FROM node:24-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund
COPY mail.mjs server.mjs local.mjs Hala.app.html ./
COPY src ./src
COPY public ./public
USER node
ENV NODE_ENV=production UDRUSU_HOSTED=1
CMD ["node","local.mjs"]
