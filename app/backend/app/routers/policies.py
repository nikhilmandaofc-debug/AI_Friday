from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..models import Policy, Commission
from ..services.commission_engine import calculate_commission

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/policies/")
def create_policy(agent_id: int, policy_type: str, premium: float, tenure: int, db: Session = Depends(get_db)):
    policy = Policy(
        agent_id=agent_id,
        policy_type=policy_type,
        premium=premium,
        tenure=tenure
    )
    db.add(policy)
    db.commit()
    db.refresh(policy)

    commission_amount = calculate_commission(policy, db)

    commission = Commission(
        policy_id=policy.id,
        agent_id=agent_id,
        amount=commission_amount
    )
    db.add(commission)
    db.commit()

    return {"policy_id": policy.id, "commission": commission_amount}