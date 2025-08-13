#stage 1
FROM node:14.18.1 as buildContainer
ARG NODE_ENV=prod
ENV NODE_ENV=${NODE_ENV}
WORKDIR /app
COPY package.json package-lock.json ./
COPY .env.prod ./.env
RUN npm install glob rimraf
RUN npm install --ignore-scripts

COPY . .

RUN rm -rf /app/dist

RUN mkdir -p 755 /app/dist

RUN npm run build

#stage 2
FROM node:14.18.1-alpine
ARG NODE_ENV=prod
ENV NODE_ENV=${NODE_ENV}
WORKDIR /app
COPY --from=buildContainer /app /app

COPY ./dockerfiles/scripts/prod/start-main /start-main
RUN sed -i 's/\r//' /start-main
RUN chmod +x /start-main
