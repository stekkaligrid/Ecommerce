# 🛒 E-Commerce Store

A full-stack e-commerce web application built using **React**, **FastAPI**, and **PostgreSQL**. The project demonstrates a complete shopping workflow, including authentication, product browsing, cart management, checkout, and order history.

---

## Tech Stack

### Frontend
- React
- Vite
- React Router DOM
- CSS

### Backend
- FastAPI
- SQLAlchemy
- JWT Authentication
- Uvicorn

### Database
- PostgreSQL

### DevOps
- Docker
- Docker Compose
- Nginx

---

## Features

- JWT-based user authentication
- Product catalog with category filtering
- Product detail page
- Quantity and size selection
- Shopping cart management
- Checkout process
- Order history
- Protected routes
- Responsive UI
- Dockerized application

---

## Project Structure

```
E-Commerce/
│
├── ecommerce-backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── images/
│
├── ecommerce-frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── Dockerfile
│   └── nginx.conf
│
├── docker-compose.yml
└── README.md
```

---

## Application Architecture

```
                React + Vite
                     │
                REST API (HTTP)
                     │
                  FastAPI
                     │
                SQLAlchemy ORM
                     │
                PostgreSQL
```

---

## Backend Setup

### Prerequisites

- Python 3.10+
- PostgreSQL

### Clone the Repository

```bash
git clone https://github.com/<your-username>/<repository-name>.git

cd <repository-name>
```

### Create Virtual Environment

```bash
cd ecommerce-backend

python3 -m venv .venv

source .venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Configure Environment

Update the database connection inside `database.py` or configure your environment variables.

Example:

```python
DATABASE_URL = "postgresql://DB_USER:DB_PASSWORD@localhost:5432/DB_NAME"
```

### Run Backend

```bash
uvicorn main:app --reload
```

Backend runs at

```
http://localhost:8000
```

Interactive API documentation

```
http://localhost:8000/docs
```

---

## Frontend Setup

### Prerequisites

- Node.js 18+
- npm

### Install Dependencies

```bash
cd ecommerce-frontend

npm install
```

### Start Development Server

```bash
npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

## Docker Setup

The project can be run entirely using Docker.

Build and start all services

```bash
docker compose up --build
```

Services

| Service | URL |
|----------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8000 |
| Swagger | http://localhost:8000/docs |
| PostgreSQL | localhost:5432 |

---

## Demo Credentials

For demonstration purposes only.

| Username | Password |
|----------|----------|
| admin | 1234 |

> **Note:** Authentication currently uses a demo user with JWT tokens. User registration and password hashing can be added in future versions.

---

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/login` | User Login |

### Products

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/products` | Get all products |
| GET | `/products/{id}` | Get product details |

### Cart

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/cart/add` | Add product to cart |
| GET | `/cart` | Get cart |
| DELETE | `/cart/{id}` | Remove item from cart |

### Orders

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/checkout` | Place order |
| GET | `/orders` | Get order history |

---

## Screenshots

You can add screenshots here.

```
screenshots/
├── login.png
├── home.png
├── product.png
├── cart.png
├── checkout.png
└── orders.png
```

---

## Future Enhancements

- User Registration
- Password Hashing
- Refresh Tokens
- Product Search
- Wishlist
- Product Reviews
- Admin Dashboard
- Inventory Management
- Payment Gateway Integration
- Alembic Database Migrations
- Unit Tests using Pytest
- CI/CD Pipeline
- Deployment to AWS or Render

---

## License

This project was developed for educational and portfolio purposes.

---

## Author

**Sandeep**

GitHub: https://github.com/<your-username>
