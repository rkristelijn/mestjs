# catalogue D05-069, bad form. INTENTIONAL (CWE-530): env file and backup copied to image.
FROM nginx:alpine
COPY .env.production /usr/share/nginx/html/.env
COPY backup.tar.gz /usr/share/nginx/html/backup.tar.gz
