FROM node:23.11.1-slim
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install --ignore-scripts

COPY . .
RUN npm run build

EXPOSE 3000

CMD sh -c "npm run migration:run && npm run seed && node dist/index.js"
