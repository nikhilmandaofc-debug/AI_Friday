from sqlalchemy.orm import Session
from ..models import CommissionRule


def calculate_commission(policy, db: Session):
    rules = db.query(CommissionRule).all()

    for rule in rules:
        if policy.policy_type == rule.policy_type and policy.premium >= rule.min_premium:
            return policy.premium * rule.commission_percentage / 100

    return 0