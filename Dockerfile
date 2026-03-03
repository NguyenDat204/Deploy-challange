# ===================================================
# CHALLENGE C — Dockerfile THIẾU HEALTHCHECK
# ===================================================
# File này hoạt động nhưng thiếu healthcheck
# Nhiệm vụ: Bổ sung HEALTHCHECK instruction!
# ===================================================

FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

USER node

# ❌ THIẾU: HEALTHCHECK instruction
# TODO: Thêm HEALTHCHECK instruction tại đây
# Yêu cầu:
# - Check endpoint /health
# - interval: 30s, timeout: 3s, start-period: 5s, retries: 3
# - Dùng wget (có sẵn trong alpine) hoặc curl

EXPOSE 3000

CMD ["node", "src/index.js"]
