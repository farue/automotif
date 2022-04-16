FROM nginx:alpine

COPY nginx/nginx.conf /etc/nginx/nginx.conf
COPY target/classes/static /usr/share/nginx/html
