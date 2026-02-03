FROM node:22-alpine

RUN apk add --no-cache su-exec shadow

WORKDIR /app

COPY frontend/package*.json ./

RUN npm install

COPY frontend/ .

COPY docker/frontend/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

EXPOSE 5173

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
CMD ["npm", "run", "dev", "--", "--host"]
