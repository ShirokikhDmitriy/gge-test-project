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
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
