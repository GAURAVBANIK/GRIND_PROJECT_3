FROM node:18-alpine

WORKDIR /app

# install curl for healthcheck
RUN apk add --no-cache curl

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 3000

CMD ["node", "index.js"]

