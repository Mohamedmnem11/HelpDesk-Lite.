# HelpDesk Lite

HelpDesk Lite is a lightweight internal support ticketing system for employees, support agents, and managers.

## Project Structure

- `server/` - Express backend, SQLite + Sequelize models, JWT auth, API routes.
- `client/` - Vite React frontend, Redux Toolkit, Tailwind CSS.

## Setup Instructions

### Backend

1. Open a terminal in `server/`
2. Run `npm install`
3. Run `npm run seed` to create the SQLite database and seed sample data.
4. Run `npm run dev` to start the development server on port `5000`.

### Frontend

1. Open a terminal in `client/`
2. Run `npm install`
3. Run `npm run dev` to start the frontend on port `5173`

The frontend proxies requests to `http://localhost:5000/api`.

## Sample Accounts

- Employee: `employee@test.com` / `123456`
- Support Agent: `agent@test.com` / `123456`
- Manager: `manager@test.com` / `123456`

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`

### Tickets
- `GET /api/tickets`
- `GET /api/tickets/:id`
- `POST /api/tickets`
- `PUT /api/tickets/:id`
- `PATCH /api/tickets/:id/status`
- `PATCH /api/tickets/:id/assign`
- `DELETE /api/tickets/:id`

### Notes
- `POST /api/tickets/:id/notes`
- `GET /api/tickets/:id/notes`

### Dashboard
- `GET /api/dashboard/summary`
- `GET /api/dashboard/stats`

## Testing

From `server/` run:

```bash
npm test
```

## Notes

- Passwords are hashed with `bcryptjs`.
- JWT tokens are used for authentication.
- Role-based access control is enforced on protected routes.
- Ticket workflow prevents invalid status transitions.
