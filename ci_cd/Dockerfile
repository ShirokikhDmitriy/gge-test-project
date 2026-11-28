# syntax=docker/dockerfile:1

# Этап проверок: если Prettier/ESLint/TypeScript находят нарушения,
# сборка останавливается и dev-образ не собирается.
FROM node:20-alpine AS checks
WORKDIR /app
ENV CI=true
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run check

# Dev-образ: Vite с HMR, исходники монтируются через docker-compose
FROM checks AS dev
COPY --chmod=755 ci_cd/docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
EXPOSE 5173
ENTRYPOINT ["docker-entrypoint.sh"]
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
