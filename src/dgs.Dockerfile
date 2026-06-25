ARG SERVICE_NAME
ARG SERVICE_PORT

FROM node:20-alpine AS builder
ARG SERVICE_NAME
WORKDIR /app
COPY src/${SERVICE_NAME}/package*.json ./
RUN npm install
COPY src/${SERVICE_NAME}/ .
COPY pb/ /pb/
RUN npm run build

FROM node:20-alpine
ARG SERVICE_PORT
WORKDIR /app
COPY --from=builder /app/package*.json ./
RUN npm install --production
COPY --from=builder /app/dist ./dist
COPY --from=builder /pb /pb
EXPOSE ${SERVICE_PORT}
CMD ["node", "dist/index.js"]
