# HVAC Service Platform (Frontend)

A responsive React frontend for an HVAC services marketplace. It consumes an existing Django + DRF backend that already provides JWT authentication, permissions, and all required endpoints.

## Tech Stack

- React
- Redux Toolkit
- React Router
- CSS (responsive)

## Features

- Service list (public) with a modern card grid
- Service detail page (JWT required)
- Profile page (JWT required)
- Users list (admin-only)
- Reusable UI components (Header, Footer, Loader, Message, cards)

## Environment Variables

Create `frontend/.env` based on [frontend/.env.sample](.env.sample).

- `REACT_APP_API_URL=http://localhost:8000/api`

## Install & Run

From the `frontend` folder:

- `npm install`
- `npm start`

If port `3000` is busy, CRA will offer `3001`.

## Application Routes

- `/` – Home (services list)
- `/service/:id` – Service detail (requires auth)
- `/profile` – Logged-in user profile (requires auth)
- `/users` – Users list (admin-only)
- `/login` – Login

## Authentication (JWT)

- Login calls `POST /api/token/`.
- The access token is stored in `localStorage` as `accessToken`.
- Protected requests attach:
	- `Authorization: Bearer <token>`

## Troubleshooting

- Blank screen: clear `localStorage` and refresh.
- CORS: if the frontend runs on `http://localhost:3001`, the backend must allow that origin.
