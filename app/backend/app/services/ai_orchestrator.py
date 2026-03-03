from .ai_models import (
    deepseek_r1,
    gpt4o,
    gpt4o_mini,
    deepseek_v3,
    llama_33,
    embeddings_model
)

from sqlalchemy.orm import Session
from ..models import Policy, Commission, Agent
import re
from sqlalchemy import text


class AIOrchestrator:

    # -----------------------------------
    # 1. Performance Insight Generator
    # -----------------------------------
    def generate_agent_insight(self, agent_id: int, db: Session):

        policies = db.query(Policy).filter(Policy.agent_id == agent_id).all()
        commissions = db.query(Commission).filter(Commission.agent_id == agent_id).all()
        agent = db.query(Agent).filter(Agent.id == agent_id).first()

        total_sales = sum(p.premium for p in policies)
        total_commission = sum(c.amount for c in commissions)
        target = agent.target_sales

        reasoning_prompt = f"""
        Analyze this insurance agent performance data:

        Agent Name: {agent.name}
        Region: {agent.region}
        Target Sales: {target}
        Total Premium Sold: {total_sales}
        Total Commission Earned: {total_commission}
        Policies Count: {len(policies)}

        Provide:
        - Performance evaluation
        - Target achievement status
        - Strength areas
        - Improvement suggestions
        """

        reasoning_output = deepseek_r1.invoke(reasoning_prompt).content

        summary_prompt = f"""
        Convert the following analysis into an executive summary
        suitable for insurance company leadership:

        {reasoning_output}
        """

        executive_summary = gpt4o.invoke(summary_prompt).content

        return {
            "detailed_analysis": reasoning_output,
            "executive_summary": executive_summary
        }

    # -----------------------------------
    # 2. Natural Language to SQL
    # -----------------------------------
    def generate_sql_from_question(self, question: str):

        sql_prompt = f"""
        Convert this natural language question into PostgreSQL SQL query.

        Question: {question}

        Tables:
        - agents(id, name, region, target_sales)
        - policies(id, agent_id, policy_type, premium, tenure, sale_date)
        - commissions(id, policy_id, agent_id, amount)

        Return only SQL query.
        """

        sql_query = gpt4o_mini.invoke(sql_prompt).content
        return sql_query

    # -----------------------------------
    # 3. Commission Rule Suggestion
    # -----------------------------------
    def suggest_commission_rule(self, policy_type: str, premium_range: str, tenure: int):

        prompt = f"""
        Suggest commission percentage for:
        Policy Type: {policy_type}
        Premium Range: {premium_range}
        Tenure: {tenure} years

        Provide recommended percentage and reasoning.
        """

        suggestion = llama_33.invoke(prompt).content
        return suggestion

    # -----------------------------------
    # 4. Code Quality Checker
    # -----------------------------------
    def review_code(self, code_snippet: str, checklist: str):

        prompt = f"""
        Review this code against the checklist:

        Checklist:
        {checklist}

        Code:
        {code_snippet}

        Provide:
        - Pass/Fail per item
        - Observations
        - Suggested improvements
        """

        review = deepseek_v3.invoke(prompt).content
        return review

    # -----------------------------------
    # 5. Anomaly Detection
    # -----------------------------------
    def detect_anomalies(self, db: Session):

        agents = db.query(Agent).all()
        performance_data = []

        for agent in agents:
            policies = db.query(Policy).filter(Policy.agent_id == agent.id).all()
            commissions = db.query(Commission).filter(Commission.agent_id == agent.id).all()

            total_sales = sum(p.premium for p in policies)
            total_commission = sum(c.amount for c in commissions)

            performance_data.append({
                "agent_id": agent.id,
                "name": agent.name,
                "region": agent.region,
                "target": agent.target_sales,
                "total_sales": total_sales,
                "total_commission": total_commission,
                "policy_count": len(policies)
            })

        prompt = f"""
        Analyze the following agent performance dataset and detect anomalies.

        Criteria:
        - Unusually high commissions relative to sales
        - Very low performance vs target
        - Outliers compared to peers
        - Suspicious commission patterns

        Dataset:
        {performance_data}

        Provide:
        - List of anomalous agents
        - Reason for anomaly
        - Severity level (Low/Medium/High)
        - Suggested action
        """

        result = deepseek_r1.invoke(prompt).content
        return result

    # -----------------------------------
    # 6. Natural Language Query Execution
    # -----------------------------------
    def execute_nl_query(self, question: str, db: Session):

        # Step 1: Generate SQL
        sql_query = self.generate_sql_from_question(question)

        # Step 2: Clean AI formatting
        sql_query = sql_query.strip()
        sql_query = re.sub(r"```sql|```", "", sql_query).strip()

        # Step 3: Safety Check
        if not sql_query.lower().startswith("select"):
            return {"error": "Only SELECT queries are allowed."}

        forbidden_keywords = ["delete", "drop", "update", "insert", "alter", "truncate"]

        for keyword in forbidden_keywords:
            if keyword in sql_query.lower():
                return {"error": f"Forbidden keyword detected: {keyword}"}

        try:
            result = db.execute(text(sql_query))
            rows = result.fetchall()
            columns = result.keys()

            data = [dict(zip(columns, row)) for row in rows]

            return {
                "generated_sql": sql_query,
                "result": data
            }

        except Exception as e:
            return {
                "generated_sql": sql_query,
                "error": str(e)
            }