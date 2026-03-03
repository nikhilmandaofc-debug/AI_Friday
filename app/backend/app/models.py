from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from .database import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True)
    password = Column(String)
    role = Column(String)  # ADMIN / AGENT

class Agent(Base):
    __tablename__ = "agents"
    id = Column(Integer, primary_key=True)
    name = Column(String)
    region = Column(String)
    target_sales = Column(Float)

class Policy(Base):
    __tablename__ = "policies"
    id = Column(Integer, primary_key=True)
    agent_id = Column(Integer, ForeignKey("agents.id"))
    policy_type = Column(String)
    premium = Column(Float)
    tenure = Column(Integer)
    sale_date = Column(DateTime, default=datetime.utcnow)

class CommissionRule(Base):
    __tablename__ = "commission_rules"
    id = Column(Integer, primary_key=True)
    policy_type = Column(String)
    min_premium = Column(Float)
    commission_percentage = Column(Float)

class Commission(Base):
    __tablename__ = "commissions"
    id = Column(Integer, primary_key=True)
    policy_id = Column(Integer, ForeignKey("policies.id"))
    agent_id = Column(Integer, ForeignKey("agents.id"))
    amount = Column(Float)