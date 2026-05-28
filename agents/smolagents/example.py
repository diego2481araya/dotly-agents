from smolagents import CodeAgent, DuckDuckGoSearchTool, AnthropicModel
from dotenv import load_dotenv

load_dotenv()

model = AnthropicModel("claude-sonnet-4-6")

agente = CodeAgent(
    tools=[DuckDuckGoSearchTool()],
    model=model,
    name="InvestigadorWeb"
)

if __name__ == "__main__":
    resultado = agente.run("Busca los mejores precios de repuestos Toyota en Costa Rica")
    print(resultado)
