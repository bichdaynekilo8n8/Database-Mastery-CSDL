FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts --no-fund --no-audit
COPY dist ./dist
COPY backend ./backend
COPY tests ./tests
USER node
CMD ["node","backend/server.js"]
