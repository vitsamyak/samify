# Samify Backend

This is the standalone custom backend for Samify, built with Node.js, Express, TypeScript, PostgreSQL, and Prisma.

## Setup Instructions

### 1. Database Setup
Ensure you have a PostgreSQL database running.

### 2. Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Update `DATABASE_URL` in `.env` to point to your PostgreSQL instance. 
Update `JWT_SECRET` with a secure random string.

### 3. Install Dependencies
```bash
npm install
```

### 4. Database Migration & Prisma Client
Apply the initial migration and generate the Prisma Client:
```bash
npx prisma migrate dev --name init
```

### 5. Start the Server
Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:4000`.

## API Endpoints

### Auth
- `POST /api/auth/register` - Create a new user (requires `email`, `password`, `fullName`)
- `POST /api/auth/login` - Login to get an HTTP-only session cookie (requires `email`, `password`)
- `POST /api/auth/logout` - Clear the session cookie
- `GET /api/auth/me` - Get current authenticated user

### Profile
- `GET /api/profile` - Get authenticated user's profile
- `PUT /api/profile` - Update authenticated user's profile (accepts `fullName`, `phone`, `profession`, `city`, `bio`)

## Architecture Notes
- Uses Argon2 for secure password hashing.
- Issues JWT tokens stored in `HttpOnly` and `SameSite` cookies to prevent XSS.
- Automatically handles CORS matching `FRONTEND_URL`.

## Production Deployment

### 1. Build Requirements
Run the following to compile TypeScript and generate the Prisma Client:
```bash
npm install
npm run build
```

### 2. Database Migrations
Always run Prisma migrations in deployment (e.g., in a release phase or post-build step) targeting your production database. Do **not** use `prisma migrate dev` or `prisma migrate reset` in production!
```bash
npx prisma migrate deploy
```

### 3. Start Command
Start the production server:
```bash
npm run start
```
*Note: The application will bind to `process.env.PORT`.*

### 4. Required Environment Variables
Ensure the following variables are securely configured in your deployment environment:

- `PORT` (e.g. `4000` or `8080`)
- `NODE_ENV` (must be set to `production`)
- `DATABASE_URL` (the production database connection string)
- `JWT_SECRET` (a strong, randomly generated string)
- `FRONTEND_URL` (the exact base URL of your deployed frontend, used for CORS)

**Optional but recommended for OAuth and Email:**
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`
- `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`

**CRITICAL:** Never commit actual secrets, API keys, or production `DATABASE_URL` connection strings to Git!
