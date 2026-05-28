from autogen_agentchat.agents import AssistantAgent, UserProxyAgent
from autogen_agentchat.teams import RoundRobinGroupChat
from autogen_ext.models.anthropic import AnthropicChatCompletionClient
from dotenv import load_dotenv
import asyncio

load_dotenv()

async def main():
    model = AnthropicChatCompletionClient(model="claude-sonnet-4-6")

    asistente = AssistantAgent(
        name="AsistenteNegocio",
        model_client=model,
        system_message="Eres un asistente de negocios para una PYME. Ayudas con ventas, operaciones y estrategia."
    )

    equipo = RoundRobinGroupChat([asistente], max_turns=3)

    resultado = await equipo.run(task="Como puedo aumentar mis ventas este mes?")
    print(resultado.messages[-1].content)

if __name__ == "__main__":
    asyncio.run(main())
