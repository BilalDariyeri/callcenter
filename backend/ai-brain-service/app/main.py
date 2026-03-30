import os
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv

# import livekit
# from livekit import agents

load_dotenv()

app = FastAPI(title="Callcenter AgenticAI - Brain Service")

class AgentContext(BaseModel):
    tenant_id: str
    customer_id: str
    room_name: str
    prompt: str

@app.get("/health")
async def health_check():
    return {"status": "OK", "service": "ai-brain-service"}

@app.post("/api/ai/agent/start")
async def start_agent(context: AgentContext):
    """
    Mock endpoint to launch a LiveKit Agent for a specific SIP/WebRTC Room.
    In a real scenario, this connects to the LiveKit server and spawns an agent worker.
    """
    print(f"[INFO] [ai-brain-service] Starting Agent for Room: {context.room_name}")
    
    # Mock Token generation
    token = f"mock-livekit-token-for-{context.room_name}"
    
    return {
        "status": "success",
        "room": context.room_name,
        "token": token,
        "message": "AI Agent successfully dispatched to the room."
    }

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    print(f"[INFO] [ai-brain-service] Starting FastAPI server on port {port}")
    uvicorn.run("app.main:app", host="0.0.0.0", port=port, reload=True)
