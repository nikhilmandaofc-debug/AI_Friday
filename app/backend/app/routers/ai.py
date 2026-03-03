from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..services.ai_orchestrator import AIOrchestrator
from ..services.embedding_service import PerformanceEmbeddingService

router = APIRouter()
ai_service = AIOrchestrator()
embedding_service = PerformanceEmbeddingService()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/ai/agent-insight/{agent_id}")
def agent_insight(agent_id: int, db: Session = Depends(get_db)):
    return ai_service.generate_agent_insight(agent_id, db)

@router.post("/ai/sql-query")
def generate_sql(question: str):
    return {"sql": ai_service.generate_sql_from_question(question)}

@router.post("/ai/suggest-commission")
def suggest_commission(policy_type: str, premium_range: str, tenure: int):
    return ai_service.suggest_commission_rule(policy_type, premium_range, tenure)

@router.post("/ai/code-review")
def code_review(code: str, checklist: str):
    return ai_service.review_code(code, checklist)

@router.get("/ai/similar-agents/{agent_id}")
def get_similar_agents(agent_id: int, db: Session = Depends(get_db)):
    similar = embedding_service.find_similar_agents(agent_id, db)
    return {"similar_agents": similar}

@router.get("/ai/detect-anomalies")
def detect_anomalies(db: Session = Depends(get_db)):
    return {"analysis": ai_service.detect_anomalies(db)}

@router.post("/ai/nl-query")
def execute_nl_query(question: str, db: Session = Depends(get_db)):
    return ai_service.execute_nl_query(question, db)