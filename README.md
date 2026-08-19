# SIH

Starter application for a Smart India Hackathon software project. It provides a Node.js/Express backend, MySQL-backed account authentication, and a small responsive web interface that can be extended once the challenge problem statement is selected.

## Structure

- `Backend/` — Express app, database pool, and authentication routes.
- `Frontend/` — static pages, styles, and browser-side form handling.
- `database/schema.sql` — initial MySQL schema.

## Run locally

1. Copy `.env.example` to `.env` and set the database credentials and `SESSION_SECRET`.
2. Create a MySQL database and run `database/schema.sql` against it.
3. Install dependencies and start the API:

   ```sh
   cd Backend
   npm install
   npm start
   ```

4. Visit `http://localhost:3000`. `GET /health` is available for container and deployment checks.

## API

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

The current skeleton deliberately keeps the domain layer open. Add feature modules under `Backend/routes` and corresponding pages under `Frontend` after choosing the SIH problem statement.
