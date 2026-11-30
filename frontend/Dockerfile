# ---- Étape 1 : build React ----
FROM node:18-alpine AS build
WORKDIR /app
# URL de l'API vue depuis le NAVIGATEUR (fixée au moment du build)
ARG REACT_APP_API_BASE_URL=http://localhost:5050/api
ENV REACT_APP_API_BASE_URL=$REACT_APP_API_BASE_URL
COPY package*.json ./
RUN npm install --no-audit --no-fund
COPY . .
RUN npm run build

# ---- Étape 2 : Nginx sert les fichiers statiques ----
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
