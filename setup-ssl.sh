#!/bin/bash
set -e

DOMAIN="zanotech.io"
EMAIL="developers@zanotech.io"
IMAGE_NAME="zanotech"
CONTAINER_NAME="zanotech-web"
NGINX_CONTAINER_NAME="zanotech-nginx"

echo "=== SSL Setup for $DOMAIN ==="

WEBROOT="/var/www/certbot"

# The port 80 server block. Serving ACME challenges from a webroot lets certbot
# issue and renew certificates while nginx keeps running (--standalone needs
# port 80 for itself, so renewals fail once nginx is up).
HTTP_SERVER_BLOCK='# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name zanotech.io www.zanotech.io;

    # Let'"'"'s Encrypt HTTP-01 challenges (certbot --webroot)
    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }

    location / {
        return 301 https://zanotech.io$request_uri;
    }
}'

# Step 1: Install nginx and certbot (snap only; the apt certbot is outdated and
# running both means two competing renewal timers)
echo "[1/6] Installing nginx and certbot..."
apt update -qq && apt install -y nginx snapd
apt remove -y certbot python3-certbot 2>/dev/null || true
snap install --classic certbot
ln -sf /snap/bin/certbot /usr/bin/certbot

# Step 2: Stop any existing containers
echo "[2/6] Stopping any running containers..."
docker stop "$CONTAINER_NAME" 2>/dev/null || true
docker rm "$CONTAINER_NAME" 2>/dev/null || true

# Step 3: Obtain Let's Encrypt certificate
echo "[3/6] Obtaining SSL certificate for $DOMAIN..."
mkdir -p "$WEBROOT"
if [ ! -f "/etc/letsencrypt/live/$DOMAIN/fullchain.pem" ]; then
  # No certificate yet, so the HTTPS block can't load: serve HTTP only for now
  echo "$HTTP_SERVER_BLOCK" > /etc/nginx/sites-available/zanotech
  ln -sf /etc/nginx/sites-available/zanotech /etc/nginx/sites-enabled/zanotech
  rm -f /etc/nginx/sites-enabled/default
  nginx -t && systemctl restart nginx
fi

certbot certonly --webroot -w "$WEBROOT" \
  --cert-name "$DOMAIN" \
  --non-interactive \
  --agree-tos \
  --keep-until-expiring \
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
echo "$HTTP_SERVER_BLOCK" > /etc/nginx/sites-available/zanotech
cat >> /etc/nginx/sites-available/zanotech << 'NGINX_CONF'

# Redirect www to the canonical bare domain (one URL per page for search engines)
server {
    listen 443 ssl;
    server_name www.zanotech.io;

    ssl_certificate /etc/letsencrypt/live/zanotech.io/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/zanotech.io/privkey.pem;

    return 301 https://zanotech.io$request_uri;
}

# HTTPS server - reverse proxy to Next.js
server {
    listen 443 ssl;
    server_name zanotech.io;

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

# Auto-renewal is handled by the certbot snap's systemd timer; reload nginx
# whenever a renewed certificate is deployed so it serves the new one
echo "Setting up certificate auto-renewal..."
crontab -l 2>/dev/null | grep -v "certbot renew" | crontab - || true
mkdir -p /etc/letsencrypt/renewal-hooks/deploy
printf '#!/bin/sh\nsystemctl reload nginx\n' > /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh
chmod 755 /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh
certbot renew --dry-run --cert-name "$DOMAIN"

echo ""
echo "=== Setup Complete ==="
echo "  - Site: https://$DOMAIN"
echo "  - Next.js running on port 3000"
echo "  - Nginx reverse proxy with SSL on ports 80/443"
echo "  - Certificate auto-renews via the snap.certbot.renew timer"
echo ""
echo "To check logs: docker logs $CONTAINER_NAME"
