from crewai import Agent, Task, Crew
from dotenv import load_dotenv

load_dotenv()

# Agente Investigador
investigador = Agent(
    role="Investigador de Mercado",
    goal="Investigar clientes potenciales y su situacion",
    backstory="Experto en analizar datos de clientes y oportunidades de negocio",
    verbose=True
)

# Agente Vendedor
vendedor = Agent(
    role="Ejecutivo de Ventas",
    goal="Calificar leads y redactar propuestas comerciales",
    backstory="Especialista en ventas consultivas para PYMES",
    verbose=True
)

# Agente Redactor
redactor = Agent(
    role="Redactor de Contenido",
    goal="Crear contenido atractivo para redes sociales y email",
    backstory="Experto en copywriting y marketing digital",
    verbose=True
)

# Tarea de ejemplo
tarea = Task(
    description="Analiza el mercado de repuestos automotrices en Costa Rica",
    agent=investigador,
    expected_output="Reporte con oportunidades y competidores principales"
)

crew = Crew(agents=[investigador, vendedor, redactor], tasks=[tarea])

if __name__ == "__main__":
    resultado = crew.kickoff()
    print(resultado)
