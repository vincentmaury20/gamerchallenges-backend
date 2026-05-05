FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY . .

RUN npm ci --omit=dev

EXPOSE 8080

CMD ["sh", "-c", "npm run db:reset && node index.js"]

