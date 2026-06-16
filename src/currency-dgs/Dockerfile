FROM node:20-alpine AS builder

WORKDIR /app

# Les fichiers sont directement dans src/currency-dgs/, pas dans un sous-dossier src/
COPY src/currency-dgs/package*.json ./
RUN npm install

COPY src/currency-dgs/ .   
COPY pb/ /pb/             

RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/package*.json ./
RUN npm install --production
COPY --from=builder /app/dist ./dist
COPY --from=builder /pb /pb

EXPOSE 4002
CMD ["node", "dist/index.js"]