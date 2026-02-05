# Agora Token Server

## Description

Basic implementation of [Agora](https://github.com/nestjs/nest) Token Server.

## Project setup

```bash
$ npm install
$ npm install agora-token @nestjs/config
```

## Env setup

Prepare a .env file in project root then fill it with the text below

```
PORT=5000
AGORA_APP_ID=xxxxxxxxxxxxxxxxxxxxxxxxx
AGORA_APP_CERTIFICATE=xxxxxxxxxxxxxxxxxxxx
TOKEN_EXPIRATION_SECONDS=3600 # 1 Hour
```
Copy your agora App ID and agora App Certificate from Agora Console and fill them above

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```