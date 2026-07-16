# E-Commerce Project

A full-stack e-commerce demo built with:
- **Frontend:** React + Vite
- **Backend:** FastAPI + SQLAlchemy
- **Database:** PostgreSQL

The application supports product browsing, authentication, cart management, checkout, and order history.

## Project Structure

- `ecommerce-backend/`
  - `main.py` — FastAPI app exposing product, cart, checkout, orders, and login endpoints
  - `models.py` — SQLAlchemy models for products, cart items, orders, and order items
  - `database.py` — PostgreSQL connection configuration
  - `images/` — static product image assets served by FastAPI

- `ecommerce-frontend/`
  - `src/` — React app source code
  - `src/App.jsx` — application routes and state management
  - `src/pages/` — pages for login, products, cart, checkout, orders, and success
  - `src/components/` — UI components, header, product cards, and route protection
  - `package.json` — frontend dependencies and scripts

## Features

- User login with a hard-coded account
- JWT authentication for protected API access
- Product listing with category filters
- Product detail view with size selection and quantity controls
- Cart management: add items, remove items, and view totals
- Checkout flow with order creation
- Order history listing
- Static image hosting for product images

## Backend Setup

### Requirements
- Python 3.10+ (recommended)
- PostgreSQL

### Configure the database

The backend uses the PostgreSQL URL defined in `ecommerce-backend/database.py`:

```python
DATABASE_URL = "postgresql://stekkali:ydnas@localhost:5432/e-commerce"
```

Update this value if your local database username, password, host, port, or database name differ.

Create the database before running the backend:

```bash
createdb e-commerce
```

### Install dependencies

Create and activate a virtual environment inside `ecommerce-backend/`:

```bash
cd ecommerce-backend
python3 -m venv .venv
source .venv/bin/activate
```

Install the required packages:

```bash
pip install fastapi uvicorn sqlalchemy psycopg2-binary python-jose[cryptography]
```

### Run the backend

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The backend API will be available at `http://localhost:8000`.

## Frontend Setup

### Requirements
- Node.js 18+ (recommended)
- npm

### Install dependencies

```bash
cd ecommerce-frontend
npm install
```

### Run the frontend

```bash
npm run dev
```

The frontend app will be served by Vite at `http://localhost:5173`.

## Docker Setup

A Docker Compose configuration is included to run PostgreSQL, the FastAPI backend, and the built React frontend together.

### Build and start the services

```bash
docker compose up --build
```

### Service ports

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`
- PostgreSQL: `localhost:5432`

## Usage

- Open `http://localhost:5173`
- Login using the default credentials:
  - Username: `admin`
  - Password: `1234`
- Browse products
- View product details and add items to cart
- Manage cart contents
- Checkout and place orders
- View past orders

## API Endpoints

### Authentication
- `POST /login` — login with username and password

### Products
- `GET /products` — list all products
- `GET /products/{id}` — get a product detail

### Cart
- `POST /cart/add` — add an item to the cart
- `GET /cart` — fetch the user cart
- `DELETE /cart/{id}` — remove a cart item

### Orders
- `POST /checkout` — place an order from the current cart
- `GET /orders` — get current user orders

## Notes

- The backend uses a hard-coded user account in `ecommerce-backend/main.py`.
- Authentication is handled via JWT stored in browser `localStorage`.
- CORS is configured to allow requests from `http://localhost:5173`.
- Static images are served from `http://localhost:8000/images`.

## Recommended Improvements

- Add real user registration and password hashing
- Add database migrations (Alembic)
- Add product seed data scripting
- Improve cart/order validation and error handling
- Add a production-ready `.env` configuration for secrets

---

Enjoy building and extending this e-commerce demo!
