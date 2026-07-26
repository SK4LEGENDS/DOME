from fastapi import APIRouter
from backend.app.schemas.domain import ChatRequestSchema
from backend.app.services.llm.llm_provider import EnergyAIService

router = APIRouter(prefix="/ai", tags=["Energy AI"])
ai_service = EnergyAIService()

@router.post("/chat")
async def ai_chat(req: ChatRequestSchema):
    page_context = {
        "page": req.page,
        "entityType": req.entityType,
        "entityId": req.entityId
    }
    res = await ai_service.chat(req.message, page_context)
    return {"success": True, "data": res}
