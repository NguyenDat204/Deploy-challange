# ===================================================
# CHALLENGE C — Dockerfile THIẾU HEALTHCHECK
# ===================================================
# File này hoạt động nhưng thiếu healthcheck
# Nhiệm vụ: Bổ sung HEALTHCHECK instruction!
# ===================================================

FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY . .

USER node

# ✅ TRIỂN KHAI: HEALTHCHECK instruction
# Yêu cầu:
# - Check endpoint /health
# - interval: 30s, timeout: 3s, start-period: 5s, retries: 3
# - Dùng wget (có sẵn trong alpine)
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:3000/health || exit 1

EXPOSE 3000

CMD ["node", "src/index.js"]
