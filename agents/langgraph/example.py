from langgraph.graph import StateGraph, END
from typing import TypedDict, Annotated
from dotenv import load_dotenv

load_dotenv()

class Estado(TypedDict):
    mensaje: str
    respuesta: str
    aprobado: bool

def clasificar(estado: Estado) -> dict:
    msg = estado["mensaje"].lower()
    if any(w in msg for w in ["precio", "cotizacion", "cuanto"]):
        return {"respuesta": "VENTAS", "aprobado": False}
    return {"respuesta": "SOPORTE", "aprobado": False}

def responder(estado: Estado) -> dict:
    area = estado["respuesta"]
    return {"respuesta": f"[{area}] Mensaje recibido, un agente te atenderá pronto.", "aprobado": True}

def debe_continuar(estado: Estado) -> str:
    return END if estado["aprobado"] else "responder"

# Construir grafo
grafo = StateGraph(Estado)
grafo.add_node("clasificar", clasificar)
grafo.add_node("responder", responder)
grafo.set_entry_point("clasificar")
grafo.add_conditional_edges("clasificar", debe_continuar)
grafo.add_edge("responder", END)

app = grafo.compile()

if __name__ == "__main__":
    resultado = app.invoke({"mensaje": "Cuanto cuesta un parabrisas?", "respuesta": "", "aprobado": False})
    print(resultado)
