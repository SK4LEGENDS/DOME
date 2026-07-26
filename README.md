# DOME (Data-Center Optimization & Monitoring Engine)

![DOME Dashboard](https://img.shields.io/badge/Status-Active-brightgreen) ![React](https://img.shields.io/badge/Frontend-React%2018-blue) ![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688) ![AI](https://img.shields.io/badge/AI-OpenRouter%20%7C%20XGBoost-orange)

DOME is an advanced AI-driven operating system for hyper-scale data centers. It bridges the gap between raw hardware telemetry and autonomous facility management, slashing cooling costs and preventing critical thermal failures using predictive Machine Learning and Generative AI.

---

## 🌟 Key Features

- **Real-Time Telemetry Dashboard:** Monitor total power usage, PUE (Power Usage Effectiveness), thermal metrics, and workload distribution across multiple data center facilities (e.g., Chennai DC-01, Mumbai DC-02, Bengaluru DC-03).
- **Energy AI Assistant:** An integrated LLM-powered chatbot (via OpenRouter) that provides context-aware operational intelligence. It fetches live metrics, explains thermal anomalies, and recommends actionable optimizations.
- **Predictive Thermal Modeling:** XGBoost-powered predictive models that forecast facility power and rack thermal stress up to 2 hours in advance.
- **AI Anomaly Detection:** Isolation Forest and Autoencoder models that automatically detect power surges, thermal spikes, and equipment degradation (e.g., CRAC unit failures).
- **Workload Optimization:** Recommends optimal placement of high-density compute jobs (like heavy LLM training) to balance thermal dissipation and minimize cooling overhead.

## 🛠 Technology Stack

### Frontend
- **React 18** (Vite)
- **TypeScript**
- **TailwindCSS** & **Framer Motion** (Styling & Micro-animations)
- **Recharts** (Data Visualization)
- **Lucide React** (Icons)

### Backend & AI
- **Python 3** & **FastAPI**
- **SQLite** & **SQLAlchemy** (Database & ORM)
- **Scikit-Learn** & **XGBoost** (Machine Learning & Predictive Modeling)
- **OpenRouter API** (Generative AI Chatbot Integration)

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- [Python](https://www.python.org/) 3.10+
- An [OpenRouter API Key](https://openrouter.ai/) (for the Energy AI Assistant)

### 1. Clone the Repository
```bash
git clone https://github.com/SK4LEGENDS/DOME.git
cd DOME
```

### 2. Set up the Backend
```bash
# Create and activate a virtual environment
python -m venv .venv
source .venv/bin/activate  # On Windows use: .venv\Scripts\activate

# Install dependencies (Assuming a requirements.txt exists or install manually)
pip install fastapi uvicorn sqlalchemy scikit-learn xgboost httpx pydantic-settings websockets

# Configure Environment Variables
# Create a .env file in the root directory and add your OpenRouter API Key:
# OPENROUTER_API_KEY=your_api_key_here

# Seed the database with initial telemetry data
python backend/seed_db.py

# Start the FastAPI backend server
python backend/main.py
```
*The backend API will run on `http://localhost:8000`.*

### 3. Set up the Frontend
```bash
# Open a new terminal in the project root
npm install

# Start the Vite development server
npm run dev
```
*The frontend will run on `http://localhost:3001` (or `5173`).*

---

## 🧠 Project Architecture

DOME utilizes a decoupled architecture designed for real-time, high-throughput streaming:
1. **Telemetry Pipeline:** Ingests metrics (CPU loads, GPU temps, Fan RPMs) into the SQLite database.
2. **Inference Engine:** Evaluates live data against serialized ML models (loaded via Joblib) to generate instant thermal risk and anomaly alerts.
3. **Intelligence Layer:** The Energy AI chatbot pulls live aggregates from the database and constructs context-rich system prompts for the LLM, enabling the AI to act as a deeply integrated Site Reliability Engineer.

## 📄 License
This project is licensed under the MIT License.
