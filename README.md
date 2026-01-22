# HVAC Services Hub

A full-stack HVAC service marketplace that lets users browse services offered by expert technicians. The platform includes public service listings, protected service detail views, admin-only user listings, and a logged-in user profile page.

## Tech Stack

- **Backend:** Django, Django REST Framework, SimpleJWT, django-cors-headers
- **Frontend:** React, Redux Toolkit, React Router

## Key Features

- Public service list with card layout
- Auth-protected service detail view
- Admin-only user list
- Logged-in user profile view
- Reusable UI components (Header, Footer, Loader, Message, cards)
- Responsive web and mobile layout

---

## Backend Setup (Django)

1. Create and activate a virtual environment (optional but recommended).
2. Install dependencies:
   - `pip install -r requirements.txt`
3. Create a backend `.env` file in `backend/.env` (optional) based on `.env.sample`.
4. Run migrations:
   - `python backend/manage.py migrate`
5. Seed sample services (optional):
   - `python backend/manage.py seed_services`
6. Create a superuser (admin):
   - `python backend/manage.py createsuperuser`
7. Run the server:
   - `python backend/manage.py runserver`

### Auth Endpoints (SimpleJWT)

- `POST /api/token/` – obtain access token
- `POST /api/token/refresh/` – refresh access token

### API Routes

- `GET /api/services` – list all services (public)
- `GET /api/service/<id>` – service detail (authenticated)
- `GET /api/users` – user list (admin only)
- `GET /api/users/profile` – logged-in user profile (authenticated)

---

## Frontend Setup (React)

1. Install dependencies:
   - `cd frontend`
   - `npm install`
2. Create a `frontend/.env` file based on `frontend/.env.sample` (optional for API base URL).
3. Run the React app:
   - `npm start`

---

## How Authentication Works

- Login by posting `username` and `password` to `/api/token/`.
- The access token is stored in local storage.
- Protected requests include the header:
  - `Authorization: Bearer <token>`

### Protected Routes

- `/service/<id>` requires authentication
- `/users/profile` requires authentication
- `/users` requires admin/superuser access

---

## Environment Variables

See [.env.sample](.env.sample) for all required settings.

Frontend uses `REACT_APP_API_URL` (example: `http://localhost:8000/api`).

---

## Recommended Usage

1. Start the backend server.
2. Start the frontend app.
3. Browse services on the homepage.
4. Log in to access service details and your profile.
5. Use a superuser account to view the user list.

### Frontend Routes

- `/` – Services list (public)
- `/service/:id` – Service detail (JWT required)
- `/profile` – Profile (JWT required)
- `/users` – Users list (admin only)
- `/login` – Login (gets token from `/api/token/`)
