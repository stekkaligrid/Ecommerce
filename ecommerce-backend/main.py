from datetime import datetime, timedelta

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import (
    HTTPAuthorizationCredentials,
    HTTPBearer,
)
from fastapi.staticfiles import StaticFiles
from jose import (
    ExpiredSignatureError,
    JWTError,
    jwt,
)
from pydantic import BaseModel

from database import SessionLocal
from models import Cart, Order, OrderItem, Product


app = FastAPI()
security = HTTPBearer()

SECRET_KEY = "mysecretkey"
ALGORITHM = "HS256"


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount(
    "/images",
    StaticFiles(directory="images"),
    name="images",
)


temp_user = {
    "username": "admin",
    "password": "1234",
}


class LoginRequest(BaseModel):
    username: str
    password: str


class CartRequest(BaseModel):
    product_id: int
    quantity: int
    size: str


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


def create_token(data: dict):
    payload = data.copy()

    payload.update(
        {
            "exp": datetime.utcnow()
            + timedelta(days=30)
        }
    )

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM,
    )


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(
        security
    ),
):
    token = credentials.credentials

    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM],
        )

        return payload["sub"]

    except ExpiredSignatureError:
        raise HTTPException(
            status_code=401,
            detail="Session expired",
        )

    except JWTError:
        raise HTTPException(
            status_code=401,
            detail="Invalid token",
        )


@app.post("/login")
async def login(user: LoginRequest):
    if (
        user.username
        != temp_user["username"]
        or user.password
        != temp_user["password"]
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials",
        )

    token = create_token(
        {"sub": user.username}
    )

    return {"access_token": token}


@app.get("/products")
async def get_products(db=Depends(get_db)):
    return db.query(Product).all()


@app.get("/products/{id}")
async def get_product(
    id: int,
    db=Depends(get_db),
):
    product = (
        db.query(Product)
        .filter(Product.id == id)
        .first()
    )

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found",
        )

    return product


@app.post("/cart/add")
async def add_to_cart(
    item: CartRequest,
    user=Depends(get_current_user),
    db=Depends(get_db),
):
    existing = (
        db.query(Cart)
        .filter(
            Cart.user_id == user,
            Cart.product_id
            == item.product_id,
            Cart.size == item.size,
        )
        .first()
    )

    if existing:
        existing.quantity += item.quantity
        db.commit()

        return {
            "message": "Cart updated"
        }

    new_item = Cart(
        user_id=user,
        product_id=item.product_id,
        quantity=item.quantity,
        size=item.size,
    )

    db.add(new_item)
    db.commit()

    return {"message": "Added to cart"}


@app.get("/cart")
async def get_cart(
    user=Depends(get_current_user),
    db=Depends(get_db),
):
    results = (
        db.query(Cart, Product)
        .join(
            Product,
            Cart.product_id
            == Product.id,
        )
        .filter(Cart.user_id == user)
        .all()
    )

    data = []

    for cart, product in results:
        data.append(
            {
                "id": cart.id,
                "product_id": product.id,
                "title": product.title,
                "price": product.price,
                "image": product.image,
                "quantity": cart.quantity,
                "size": cart.size,
            }
        )

    return data


@app.delete("/cart/{id}")
async def remove_item(
    id: int,
    user=Depends(get_current_user),
    db=Depends(get_db),
):
    item = (
        db.query(Cart)
        .filter(
            Cart.id == id,
            Cart.user_id == user,
        )
        .first()
    )

    if not item:
        raise HTTPException(
            status_code=404,
            detail="Item not found",
        )

    db.delete(item)
    db.commit()

    return {"message": "Removed"}


@app.post("/checkout")
async def checkout(
    user=Depends(get_current_user),
    db=Depends(get_db),
):
    cart_items = (
        db.query(Cart)
        .filter(Cart.user_id == user)
        .all()
    )

    if not cart_items:
        raise HTTPException(
            status_code=400,
            detail="Cart is empty",
        )

    total = 0

    for item in cart_items:
        product = (
            db.query(Product)
            .filter(
                Product.id
                == item.product_id
            )
            .first()
        )

        total += (
            product.price
            * item.quantity
        )

    new_order = Order(
        user_id=user,
        total_amount=total,
        status="PLACED",
    )

    db.add(new_order)
    db.commit()
    db.refresh(new_order)

    for item in cart_items:
        db.add(
            OrderItem(
                order_id=new_order.id,
                product_id=item.product_id,
                quantity=item.quantity,
                size=item.size,
            )
        )

    db.query(Cart).filter(
        Cart.user_id == user
    ).delete()

    db.commit()

    return {
        "message": "Order placed",
        "order_id": new_order.id,
        "total": total,
    }


@app.get("/orders")
async def get_orders(
    user=Depends(get_current_user),
    db=Depends(get_db),
):
    return (
        db.query(Order)
        .filter(Order.user_id == user)
        .order_by(Order.id.desc())
        .all()
    )