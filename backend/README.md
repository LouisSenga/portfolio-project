# Portfolio API

Express API backed by PostgreSQL through Sequelize. It stores public contact messages and exposes protected inbox routes for administration.

## Start locally

1. Set `DATABASE_URL`, `CORS_ORIGIN`, and a secure `ADMIN_API_KEY` in `.env`.
2. Install dependencies with `npm install`.
3. Run the API with `npm run dev`.

The development server automatically restarts when a TypeScript source file or the backend `.env` file changes. This reloads environment variables because the process is started again.

On Render, create a PostgreSQL database, attach its `DATABASE_URL` to the web service, then use `npm install && npm run build` as the build command and `npm start` as the start command. Sequelize creates the `contact_messages` table on the first startup.

The public endpoint is `POST /api/v1/contact-messages`. Administrative inbox endpoints live under `/api/v1/admin/contact-messages` and require the `x-admin-api-key` header.
