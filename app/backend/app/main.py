from fastapi import FastAPI
from .database import engine
from .models import Base
from .routers import policies
from .routers import ai
from .routers import dashboard

app = FastAPI()

app.include_router(policies.router)
app.include_router(ai.router)
app.include_router(dashboard.router)

Base.metadata.create_all(bind=engine)

@app.get("/")
def root():
    return {"message": "Agent Commission System Running"}


