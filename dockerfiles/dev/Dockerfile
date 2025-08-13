
FROM node:14.18.1

ARG NODE_ENV=dev
ENV NODE_ENV=${NODE_ENV}

WORKDIR /app

COPY package.json package-lock.json ./
COPY .env.dev ./.env

RUN npm install glob rimraf
RUN npm install

COPY . .

RUN rm -rf /app/dist-api

RUN mkdir -p 755 /app/dist-api

COPY ./dockerfiles/scripts/dev/start-main /start-main
RUN sed -i 's/\r//' /start-main
RUN chmod +x /start-main