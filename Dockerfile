# 1. 화면을 만들어요
FROM node:26.13.1-trixie-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# 2. 가게를 여는 데 필요한 것만 담아요
FROM node:26.13.1-trixie-slim
ARG VERSION=v0
ENV VERSION=$VERSION
WORKDIR /app
COPY package.json server.js ./
COPY --from=build /app/dist ./dist
USER node
CMD ["node", "server.js"]
