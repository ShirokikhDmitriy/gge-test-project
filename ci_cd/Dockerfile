# syntax=docker/dockerfile:1

# Этап проверок: если Prettier/ESLint/TypeScript находят нарушения,
# сборка останавливается и образ не собирается.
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

# Прод-сборка: статические файлы в /app/dist
FROM checks AS build
RUN npm run build

# Прод-образ: nginx раздаёт собранную статику
FROM nginx:1.27-alpine AS prod
ENV NODE_ENV=production
COPY ci_cd/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
