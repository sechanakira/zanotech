#!/usr/bin/env bash
#
# Build the Zano Technologies site into a portable Docker image tarball that can
# be copied to the server and applied with `docker load`.
#
# Usage:
#   ./scripts/build-image.sh [TAG]
#
# Environment overrides:
#   SITE_URL    Public origin baked into the build (default: https://zanotech.io)
#   PLATFORM    Target platform for the image     (default: linux/amd64)
#   OUT_DIR     Where to write the tarball         (default: ./dist)
#
set -euo pipefail

IMAGE_NAME="zanotech"
TAG="${1:-$(date +%Y%m%d-%H%M%S)}"
SITE_URL="${SITE_URL:-https://zanotech.io}"
PLATFORM="${PLATFORM:-linux/amd64}"
OUT_DIR="${OUT_DIR:-dist}"

cd "$(dirname "$0")/.."

REF="${IMAGE_NAME}:${TAG}"
TARBALL="${OUT_DIR}/${IMAGE_NAME}-${TAG}.tar.gz"

mkdir -p "$OUT_DIR"

echo ">> Building ${REF} for ${PLATFORM} (NEXT_PUBLIC_SITE_URL=${SITE_URL})"
# --provenance/--sbom off keeps the output a plain single-image tar that
# `docker load` accepts on any daemon (attestation manifest lists break older ones).
docker build \
  --platform "$PLATFORM" \
  --provenance=false \
  --sbom=false \
  --build-arg "NEXT_PUBLIC_SITE_URL=${SITE_URL}" \
  --tag "$REF" \
  --tag "${IMAGE_NAME}:latest" \
  .

echo ">> Saving image to ${TARBALL}"
docker save "$REF" "${IMAGE_NAME}:latest" | gzip > "$TARBALL"

BASENAME="$(basename "$TARBALL")"

echo
echo "Done."
echo "  Artifact : ${TARBALL} ($(du -h "$TARBALL" | cut -f1))"
echo
echo "Copy to the server:"
echo "  scp ${TARBALL} user@zanotech.io:/tmp/"
echo
echo "Then on the server:"
echo "  gunzip -c /tmp/${BASENAME} | docker load"
echo "  docker stop zanotech-web && docker rm zanotech-web"
echo "  docker run -d --name zanotech-web --restart unless-stopped -p 3000:3000 \\"
echo "    -e SMTP_HOST=\"\$SMTP_HOST\" -e SMTP_PORT=\"\$SMTP_PORT\" \\"
echo "    -e SMTP_USER=\"\$SMTP_USER\" -e SMTP_PASS=\"\$SMTP_PASS\" \\"
echo "    -e SMTP_FROM_EMAIL=noreply@zanotech.io \\"
echo "    zanotech:latest"
