import numpy as np
import faiss
from sqlalchemy.orm import Session
from typing import List

from ..models import Agent, Policy, Commission
from .ai_models import embeddings_model


class PerformanceEmbeddingService:

    def __init__(self):
        self.index = None
        self.agent_ids: List[int] = []

    # -----------------------------------
    # Build agent performance profile text
    # -----------------------------------
    def build_agent_profile_text(self, agent, policies, commissions):

        total_sales = sum(p.premium for p in policies)
        total_commission = sum(c.amount for c in commissions)

        profile_text = f"""
        Agent Name: {agent.name}
        Region: {agent.region}
        Target Sales: {agent.target_sales}
        Total Sales: {total_sales}
        Total Commission: {total_commission}
        Number of Policies Sold: {len(policies)}
        """

        return profile_text.strip()

    # -----------------------------------
    # Build FAISS vector index
    # -----------------------------------
    def build_index(self, db: Session):

        agents = db.query(Agent).all()

        vectors = []
        self.agent_ids = []

        for agent in agents:
            policies = db.query(Policy).filter(Policy.agent_id == agent.id).all()
            commissions = db.query(Commission).filter(Commission.agent_id == agent.id).all()

            profile_text = self.build_agent_profile_text(agent, policies, commissions)

            embedding = embeddings_model.embed_query(profile_text)

            vectors.append(embedding)
            self.agent_ids.append(agent.id)

        if not vectors:
            self.index = None
            return

        vectors_np = np.array(vectors).astype("float32")

        dimension = vectors_np.shape[1]
        self.index = faiss.IndexFlatL2(dimension)
        # pylint: disable=no-value-for-parameter
        self.index.add(vectors_np)

    # -----------------------------------
    # Find similar agents
    # -----------------------------------
    def find_similar_agents(self, agent_id: int, db: Session, top_k: int = 3):

        # Build index if not built
        if self.index is None:
            self.build_index(db)

        if self.index is None:
            return []

        # Fetch target agent
        agent = db.query(Agent).filter(Agent.id == agent_id).first()

        if not agent:
            return []

        policies = db.query(Policy).filter(Policy.agent_id == agent_id).all()
        commissions = db.query(Commission).filter(Commission.agent_id == agent_id).all()

        profile_text = self.build_agent_profile_text(agent, policies, commissions)
        query_vector = embeddings_model.embed_query(profile_text)

        query_vector_np = np.array([query_vector]).astype("float32")

        # pylint: disable=no-value-for-parameter
        distances, indices = self.index.search(query_vector_np, top_k + 1)

        similar_agents = []

        for idx in indices[0]:
            similar_agent_id = self.agent_ids[idx]

            if similar_agent_id != agent_id:
                similar_agents.append(similar_agent_id)

        return similar_agents[:top_k]