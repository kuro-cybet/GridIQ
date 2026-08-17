# GridIQ Mock Backend API

FastAPI-powered mock backend for the GridIQ Energy Management System & Microgrid SCADA Platform.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
pip install -r backend/requirements.txt
```

### 2. Run Server
```bash
# Option A: via npm script
npm run backend

# Option B: via uvicorn directly
uvicorn backend.main:app --reload --port 8000
```

The server starts at `http://localhost:8000`.

### 3. Interactive API Documentation (Swagger UI)
Visit `http://localhost:8000/docs` in your browser to test endpoints interactively.

---

## 📡 API Endpoints Overview

| Category | Method | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **Health** | `GET` | `/` | Service health status |
| **Auth** | `POST` | `/api/auth/login` | Role-based authentication (`operator` vs `viewer`) |
| **Telemetry** | `GET` | `/api/telemetry/live` | Live generation, demand, SoC, frequency, net flow |
| **Assets** | `GET` | `/api/assets` | Fleet registry & health factors |
| **BESS** | `GET` | `/api/battery/status` | Current BESS state & stored MWh |
| **BESS** | `POST` | `/api/battery/dispatch` | Mode dispatch (`AUTO`, `STANDBY`, `CHARGE`, `DISCHARGE`) |
| **Faults** | `GET` | `/api/faults` | Active and historical incident alerts |
| **Faults** | `PATCH`| `/api/faults/{id}/status` | Update incident status (`Acknowledged`, `Resolved`) |
| **Forecasts** | `GET` | `/api/forecasts/24h` | 24-hour predictive generation & demand curve |
| **Reports** | `GET` | `/api/reports/summary` | Compliance, renewable fraction, carbon offsets |

---

## 🛠️ Architecture

- `backend/main.py`: FastAPI application router, CORS middleware, and route handlers.
- `backend/simulation.py`: In-memory stateful microgrid simulation loop.
- `backend/models.py`: Pydantic data schemas and validation rules.
- `backend/requirements.txt`: Python package requirements.
