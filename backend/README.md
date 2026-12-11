<div align="center">
  <img src="./assets/snakes-icon.png" alt="Snakes Logo" width="150" height="150" />
  <h1>Snakes Game Backend</h1>
</div>

This project is the backend for a Snake game application built with NestJS, Prisma, and MariaDB. It handles player authentication, score tracking, user data, and leaderboard-related endpoints.

The backend exposes a REST API that allows the frontend to register and log in users, save player scores, and retrieve leaderboard and high-score information securely.

This project was created primarily as a learning project to gain practical experience with fullstack development and to better understand technologies and concepts such as NestJS, TypeScript, REST APIs, databases, Prisma, Docker, authentication, and backend architecture.

## Tech Stack

- NestJS
- TypeScript
- Prisma ORM
- MariaDB
- Docker & Docker Compose
- JWT Authentication
- Swagger/OpenAPI

## Features

- User registration and login
- JWT-based authentication
- Protected routes for game updates
- Save and update game score data
- Retrieve the latest score
- Retrieve the overall high score
- Retrieve a user's high score by username
- View leaderboard rankings
- Input validation with class-validator
- Swagger API documentation
- Database-ready setup with Prisma migrations

## Project Structure

```bash
src/
  controllers/       # API routes
  services/          # Business logic
  modules/           # NestJS modules
  dto/               # Request validation objects
  generated/         # Prisma generated client
  auth.guard.ts      # JWT auth guard
  main.ts            # App bootstrap
prisma/
  schema.prisma       # Database schema
  migrations/         # Prisma migration files
docker-compose.yml   # MariaDB + phpMyAdmin setup
```

## Prerequisites

Before running the project, make sure you have:

- Node.js 20+ or newer
- npm
- Docker
- Docker Compose

## Environment Variables

Create a `.env` file in the project root with the following values:

```env
DATABASE_URL="mysql://snakes:snakes_password@localhost:3306/snakes"
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USERNAME=snakes
DATABASE_PASSWORD=snakes_password
DATABASE_NAME=snakes
JWT_SECRET=change-this-secret
PORT=3000
```

> These values match the Docker setup in `docker-compose.yml`.

## Run the Project

### 1) Install dependencies

```bash
npm install
```

### 2) Start the database

```bash
docker compose up -d
```

This starts:

- MariaDB on `localhost:3306`
- phpMyAdmin on `http://localhost:8080`

### 3) Generate the Prisma client

```bash
npm run prisma:generate
```

### 4) Run Prisma migrations

```bash
npm run prisma:migrate
```

This creates the database tables based on `prisma/schema.prisma`.

### 5) Start the backend in development mode

```bash
npm run start:dev
```

The API will be available at:

- http://localhost:3000
- Swagger docs: http://localhost:3000/api

## API Overview

### Authentication

- `POST /auth/register` — register a new user
- `POST /auth/login` — log in and receive a JWT token

### Game Data

- `GET /game-data` — get all game data
- `PUT /game-data` — update game data (requires JWT)

### Scores

- `GET /game-data/score/latest` — get the latest score
- `GET /game-data/score/leaderboard` — get leaderboard rankings

### User Data

- `GET /game-data/user/highscore/username?username=...` — get a specific user's high score
- `GET /game-data/user/highscore` — get the overall high score
- `DELETE /game-data/user/username?username=...` — delete a user (requires JWT)
