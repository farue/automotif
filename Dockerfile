FROM node:17-alpine as build

WORKDIR /app
COPY . .
RUN npm install
RUN npm run webapp:prod


FROM nginx:alpine

COPY nginx/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/target/classes/static /usr/share/nginx/html
