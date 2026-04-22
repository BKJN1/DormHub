# DormHub — Mini Marketplace for Dorm Students

DormHub is a fullstack web application where students can buy, sell, and request items within a dormitory.

---

## Features

- Create, edit, delete products
- Create and accept requests
- User profile management
- JWT Authentication (login/logout)
- Categories for products
- Filter system (All / My / Others / Active / Accepted)

---

## Tech Stack

### Frontend
- Angular
- TypeScript
- CSS

### Backend
- Django
- Django REST Framework (DRF)
- JWT (SimpleJWT)

---

## Authentication

- JWT-based authentication
- Access & Refresh tokens
- HTTP Interceptor for automatic token handling

---

## API Endpoints

### Auth
- `POST /api/token/` — login
- `POST /api/token/refresh/`

### Products
- `GET /api/products/`
- `POST /api/products/`
- `PUT /api/products/{id}/`
- `DELETE /api/products/{id}/`

### Requests
- `GET /api/requests/`
- `POST /api/requests/`
- `POST /api/requests/{id}/accept/`

### Profile
- `GET /api/profile/`
- `PUT /api/profile/`

### Categories
- `GET /api/categories/`

---

## Postman

All API requests are available in:

postman/dormhub_postman.json

## Group members:
Аргин Бекежан
Нурдымбек Элизат
Абилтаев Улан
Саят Рыстай

