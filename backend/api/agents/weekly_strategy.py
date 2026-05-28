from crewai import Agent, Task, Crew, Process
from anthropic import Anthropic
from typing import Optional
import json

client = Anthropic()


def build_weekly_strategy_crew(business_profile: dict, dotly_metrics: Optional[dict] = None) -> Crew:
    """
    Crew de agentes para generar la estrategia semanal del negocio.
    Pipeline: Market Research → Competitor Intel → Content Strategist → Content Planner
    """

    market_researcher = Agent(
        role="Market Research Specialist LATAM",
        goal="Investigar tendencias actuales del mercado y oportunidades para el negocio",
        backstory=(
            "Especialista en mercados de LATAM con foco en {industry}. "
            "Identifica tendencias, cambios de comportamiento del consumidor y oportunidades emergentes."
        ),
        verbose=True,
        allow_delegation=False,
    )

    competitor_analyst = Agent(
        role="Competitor Intelligence Analyst",
        goal="Analizar qué están haciendo los competidores y encontrar gaps de mercado",
        backstory=(
            "Analista experto en inteligencia competitiva para negocios LATAM. "
            "Detecta movimientos de la competencia y encuentra diferenciadores únicos."
        ),
        verbose=True,
        allow_delegation=False,
    )

    content_strategist = Agent(
        role="Content Strategist",
        goal="Diseñar la estrategia de contenido semanal basada en research y métricas del negocio",
        backstory=(
            "Estratega de contenido especializado en emprendedores LATAM. "
            "Crea planes de contenido que generan leads y posicionan al emprendedor como autoridad."
        ),
        verbose=True,
        allow_delegation=False,
    )

    market_research_task = Task(
        description=(
            f"Investiga las tendencias actuales para un negocio en {business_profile.get('industry', 'servicios')} "
            f"en LATAM. El negocio es: {business_profile.get('description', '')}. "
            "Identifica: top 3 tendencias de esta semana, cambios de comportamiento del consumidor, "
            "y oportunidades de contenido para la semana."
        ),
        expected_output="Reporte de 300 palabras con tendencias, insights y oportunidades específicas para la semana",
        agent=market_researcher,
    )

    competitor_task = Task(
        description=(
            f"Analiza el panorama competitivo para {business_profile.get('name', 'el negocio')} "
            f"en {business_profile.get('industry', 'su industria')}. "
            "Identifica: qué contenido está publicando la competencia, gaps que podemos aprovechar, "
            "y ángulos de diferenciación únicos."
        ),
        expected_output="Análisis competitivo con 3-5 gaps de mercado y ángulos diferenciadores concretos",
        agent=competitor_analyst,
    )

    strategy_task = Task(
        description=(
            "Con base en el research de mercado y análisis competitivo, crea el plan de contenido semanal. "
            f"El negocio tiene {business_profile.get('teamSize', 1)} persona(s) y su mercado objetivo es "
            f"{business_profile.get('targetMarket', 'emprendedores LATAM')}. "
            "Genera: 1 video para LinkedIn, 3 posts para Instagram, 1 hilo para X, "
            "y los temas de la semana en orden de prioridad."
        ),
        expected_output=(
            "Plan de contenido semanal en JSON con: summary (string), priorities (list), "
            "contentPlan (list de items con platform, type, topic, hook), keyInsights (list)"
        ),
        agent=content_strategist,
    )

    crew = Crew(
        agents=[market_researcher, competitor_analyst, content_strategist],
        tasks=[market_research_task, competitor_task, strategy_task],
        process=Process.sequential,
        verbose=True,
    )

    return crew


async def run_weekly_strategy(business_profile: dict, dotly_metrics: Optional[dict] = None) -> dict:
    crew = build_weekly_strategy_crew(business_profile, dotly_metrics)
    result = crew.kickoff(inputs={
        "industry": business_profile.get("industry", "servicios"),
        "business_name": business_profile.get("name", "el negocio"),
    })
    return {"result": str(result), "status": "completed"}
