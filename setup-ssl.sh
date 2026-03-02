#!/bin/bash
set -e

DOMAIN="zanotech.io"
EMAIL="developers@zanotech.io"
IMAGE_NAME="zanotech"
CONTAINER_NAME="zanotech-web"
NGINX_CONTAINER_NAME="zanotech-nginx"

echo "=== SSL Setup for $DOMAIN ==="

# Step 1: Install certbot if not already installed
echo "[1/6] Installing certbot..."
apt update -qq && apt install -y certbot nginx

# Step 2: Stop any existing containers
echo "[2/6] Stopping any running containers..."
docker stop "$CONTAINER_NAME" 2>/dev/null || true
docker rm "$CONTAINER_NAME" 2>/dev/null || true
systemctl stop nginx 2>/dev/null || true

# Step 3: Obtain Let's Encrypt certificate
echo "[3/6] Obtaining SSL certificate for $DOMAIN..."
certbot certonly --standalone \
  --non-interactive \
  --agree-tos \
  --email "$EMAIL" \
  -d "$DOMAIN" \
  -d "www.$DOMAIN"

echo "Certificate obtained successfully!"

# Step 4: Check for SMTP credentials
if [ -z "$SMTP_HOST" ]; then
  echo ""
  echo "SMTP credentials are needed to send application emails."
  read -p "Enter SMTP host (e.g., smtp.gmail.com): " SMTP_HOST
  read -p "Enter SMTP port [587]: " SMTP_PORT
  SMTP_PORT=${SMTP_PORT:-587}
  read -p "Enter SMTP username: " SMTP_USER
  read -sp "Enter SMTP password: " SMTP_PASS
  echo ""
fi

# Step 5: Run the Next.js container
echo "[5/6] Starting Next.js container..."
docker run -d \
  --name "$CONTAINER_NAME" \
  --restart unless-stopped \
  -p 3000:3000 \
  -e SMTP_HOST="$SMTP_HOST" \
  -e SMTP_PORT="$SMTP_PORT" \
  -e SMTP_USER="$SMTP_USER" \
  -e SMTP_PASS="$SMTP_PASS" \
  -e SMTP_FROM_EMAIL="noreply@zanotech.io" \
  "$IMAGE_NAME"

# Step 6: Set up nginx as reverse proxy with SSL
echo "[6/6] Configuring nginx reverse proxy..."
cat > /etc/nginx/sites-available/zanotech << 'NGINX_CONF'
# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name zanotech.io www.zanotech.io;
    return 301 https://$host$request_uri;
}

# HTTPS server - reverse proxy to Next.js
server {
    listen 443 ssl;
    server_name zanotech.io www.zanotech.io;

    ssl_certificate /etc/letsencrypt/live/zanotech.io/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/zanotech.io/privkey.pem;

    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        client_max_body_size 10M;
    }

    location /_next/static/ {
        proxy_pass http://127.0.0.1:3000;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml text/javascript;
}
NGINX_CONF

ln -sf /etc/nginx/sites-available/zanotech /etc/nginx/sites-enabled/zanotech
rm -f /etc/nginx/sites-enabled/default

nginx -t && systemctl restart nginx

# Set up auto-renewal cron job
echo "Setting up certificate auto-renewal..."
CRON_JOB="0 3 * * * certbot renew --pre-hook 'systemctl stop nginx' --post-hook 'systemctl start nginx' --quiet"
(crontab -l 2>/dev/null | grep -v "certbot renew" ; echo "$CRON_JOB") | crontab -

echo ""
echo "=== Setup Complete ==="
echo "  - Site: https://$DOMAIN"
echo "  - Next.js running on port 3000"
echo "  - Nginx reverse proxy with SSL on ports 80/443"
echo "  - Certificate auto-renews daily at 3 AM"
echo ""
echo "To check logs: docker logs $CONTAINER_NAME"
