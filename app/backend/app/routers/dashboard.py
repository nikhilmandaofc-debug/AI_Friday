from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from ..database import SessionLocal
from ..models import Agent, Policy, Commission

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/dashboard/summary")
def dashboard_summary(db: Session = Depends(get_db)):

    total_agents = db.query(Agent).count()
    total_sales = db.query(func.sum(Policy.premium)).scalar() or 0
    total_commission = db.query(func.sum(Commission.amount)).scalar() or 0

    return {
        "total_agents": total_agents,
        "total_sales": total_sales,
        "total_commission": total_commission
    }