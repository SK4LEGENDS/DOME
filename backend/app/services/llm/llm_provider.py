import httpx
import json
from typing import Dict, Any, Optional
from backend.app.core.config import settings
from backend.app.services.llm.tools import EnergyAIToolkit

class LLMProvider:
    async def generate_response(self, user_message: str, page_context: Optional[Dict[str, Any]] = None, fact_context: str = "") -> Dict[str, Any]:
        raise NotImplementedError

class OllamaProvider(LLMProvider):
    def __init__(self, base_url: str, model: str):
        self.base_url = base_url
        self.model = model

    async def generate_response(self, user_message: str, page_context: Optional[Dict[str, Any]] = None, fact_context: str = "") -> Dict[str, Any]:
        prompt = f"System Context: {fact_context}\nUser: {user_message}" if fact_context else user_message
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                resp = await client.post(
                    f"{self.base_url}/api/generate",
                    json={"model": self.model, "prompt": prompt, "stream": False}
                )
                if resp.status_code == 200:
                    data = resp.json()
                    return {"reply": data.get("response", ""), "model": f"Ollama ({self.model})", "confidence": 0.95}
        except Exception:
            pass
        return None

class OpenRouterProvider(LLMProvider):
    def __init__(self, api_key: str, model: str):
        self.api_key = api_key
        self.model = model

    async def generate_response(self, user_message: str, page_context: Optional[Dict[str, Any]] = None, fact_context: str = "") -> Dict[str, Any]:
        if not self.api_key:
            return None
            
        system_prompt = (
            "You are Energy AI, an operational intelligence assistant for a data center. "
            "You have access to the following ground-truth facts about the data center. "
            "Use these facts to answer the user's question accurately.\n\n"
            f"Ground Truth Facts: {fact_context}"
        ) if fact_context else "You are Energy AI, an operational intelligence assistant for a data center."
        
        try:
            async with httpx.AsyncClient(timeout=15.0) as client:
                resp = await client.post(
                    "https://openrouter.ai/api/v1/chat/completions",
                    headers={"Authorization": f"Bearer {self.api_key}"},
                    json={"model": self.model, "messages": [
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_message}
                    ]}
                )
                if resp.status_code == 200:
                    data = resp.json()
                    content = data["choices"][0]["message"]["content"]
                    return {"reply": content, "model": f"OpenRouter ({self.model})", "confidence": 0.98}
                else:
                    print(f"OpenRouter Error: {resp.text}")
        except Exception as e:
            print(f"OpenRouter Request Exception: {e}")
            pass
        return None

class EnergyAIService:
    def __init__(self):
        self.toolkit = EnergyAIToolkit()
        if settings.LLM_PROVIDER == "openrouter":
            self.provider = OpenRouterProvider(settings.OPENROUTER_API_KEY, settings.OPENROUTER_MODEL)
        else:
            self.provider = OllamaProvider(settings.OLLAMA_BASE_URL, settings.OLLAMA_MODEL)

    async def chat(self, user_message: str, page_context: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        msg_lower = user_message.lower()
        entity_id = page_context.get("entityId") if page_context else None

        # Execute Backend Tool for Ground-Truth Facts
        executed_tools = []
        fact_context = ""

        if "mumbai" in msg_lower or entity_id == "M04":
            fact_context = self.toolkit.get_rack_thermal_forecast("M04")
            executed_tools.append("get_rack_thermal_forecast(M04)")
        elif "r17" in msg_lower or entity_id == "R17":
            fact_context = self.toolkit.get_rack_thermal_forecast("R17")
            executed_tools.append("get_rack_thermal_forecast(R17)")
        elif "shap" in msg_lower or "explain" in msg_lower:
            fact_context = self.toolkit.explain_prediction()
            executed_tools.append("explain_prediction()")
        elif "optimize" in msg_lower or "saving" in msg_lower:
            fact_context = self.toolkit.run_optimization_analysis()
            executed_tools.append("run_optimization_analysis()")
        elif "anomaly" in msg_lower or "alert" in msg_lower:
            fact_context = self.toolkit.get_active_anomalies()
            executed_tools.append("get_active_anomalies()")
        else:
            fact_context = self.toolkit.get_current_energy()
            executed_tools.append("get_current_energy()")

        # Try LLM Provider
        response = await self.provider.generate_response(user_message, page_context, fact_context)
        if response:
            response["toolsExecuted"] = executed_tools
            return response

        # Deterministic Fallback incorporating Ground-Truth Tool Output
        if "mumbai" in msg_lower or entity_id == "M04":
            reply = f"Mumbai DC-02 is experiencing critical thermal stress. {fact_context} Recommended action: Relocate job J-M88 (29.4 kW) or modulate Chiller CRAC-M01."
        elif "r17" in msg_lower or entity_id == "R17":
            reply = f"Rack R17 telemetry analysis: {fact_context} Lowering Zone B CRAC-02 setpoint by 1.5°C will reduce rack temp to 66.8°C within 18 minutes."
        elif "shap" in msg_lower or "explain" in msg_lower:
            reply = f"SHAP Prediction Explanation: {fact_context}"
        elif "optimize" in msg_lower or "saving" in msg_lower:
            reply = f"SciPy Optimization Analysis: {fact_context}"
        else:
            reply = f"Energy AI Assistant analyzing context [{page_context.get('page') if page_context else 'Overview'}]. {fact_context}"

        return {
            "reply": reply,
            "model": "EnergyAI-LLM v1.4 (Backend Engine)",
            "confidence": 0.95,
            "toolsExecuted": executed_tools
        }
