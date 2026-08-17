# GridIQ — Smart Renewable Energy Grid Management Platform

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)](https://www.docker.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**GridIQ** is an academic software-only prototype and modern industrial SCADA-inspired Energy Management System (EMS) designed for monitoring, forecasting, and controlling smart microgrids and distributed renewable energy resources (DERs).

---

## 📑 Table of Contents
1. [Platform Overview & Vision](#platform-overview--vision)
2. [Key Capabilities & Specialized Views](#key-capabilities--specialized-views)
3. [Role-Based Access Control (RBAC)](#role-based-access-control-rbac)
4. [Software & Simulation Architecture](#software--simulation-architecture)
5. [Proposed Industrial SCADA Hardware Integration](#proposed-industrial-scada-hardware-integration)
6. [Design System & Industrial Theme](#design-system--industrial-theme)
7. [Getting Started & Local Development](#getting-started--local-development)
8. [Docker Deployment](#docker-deployment)
9. [Project Structure](#project-structure)
10. [Academic Prototype Scope & Roadmap](#academic-prototype-scope--roadmap)

---

## 🌟 Platform Overview & Vision

Modern energy grids demand centralized situational awareness across highly variable renewable sources (Solar PV, Wind), Battery Energy Storage Systems (BESS), substations, and fluctuating load profiles. 

GridIQ delivers an operations control room experience with real-time operational metrics, interactive storage dispatch controls, incident triage workflows, AI-assisted generation and demand forecasting, and automated executive reporting.

> **Note**: This is a **software-only academic prototype**. No physical hardware or sensors are required; all live telemetry, degradation parameters, and alert triggers are powered by an internal reactive simulation engine.

---

## 🖥️ Key Capabilities & Specialized Views

Each page is purpose-built with its own information hierarchy, custom widgets, and interaction patterns:

### 1. 🌐 Overview Dashboard ("What is happening right now?")
* **Live Grid KPI Strip**: Total Generation, Active Grid Demand, Battery State of Charge (SoC), Grid Frequency (50.0 Hz nominal), and Live Net Balance.
* **Energy Balance Telemetry**: Real-time generation vs. demand curve with net power flow indicators.
* **Generation Mix**: Doughnut distribution across Solar, Wind, BESS, and Grid Import.
* **Critical Quick Alarms**: High-visibility warning tray for immediate operator response.

### 2. ⚡ Renewable Assets ("What assets are operating?")
* **Asset Fleet Registry**: Tabular and card-level monitoring of Solar Parks, Wind Turbines, and Biomass generators.
* **Telemetry Metrics**: Real-time capacity factor, inverter temperature, efficiency %, and operating status (Online / Degraded / Maintenance).
* **Asset Health Analysis**: Visual tracking of degraded infrastructure requiring preventive maintenance.

### 3. 🔋 Battery Energy Storage System (BESS) ("How is energy storage performing?")
* **Interactive Central Storage Visualizer**: Real-time dynamic visual battery cell with live fill level, capacity (MWh), and temperature tracking.
* **Operating Modes**: Toggle between **Auto (Peak Shaving)** and **Standby**.
* **Manual Override Dispatch**: Instant controls to simulate **Charge (+4.2 MW)** and **Discharge (-3.8 MW)** cycles.

### 4. 🚨 Faults & Incident Management ("What is wrong and what needs attention?")
* **Severity Matrix**: Categorized counts for Critical, High, Medium, and Resolved events.
* **Interactive Incident Triage**: Master-detail view to inspect event triggers, affected assets, and timestamps.
* **Resolution Workflow**: Operator actions to **Acknowledge** alarms or **Mark as Resolved**, clearing alerts in real-time.

### 5. 📈 AI-Driven Forecasts ("What is expected next?")
* **Predictive 24-Hour Horizon**: Machine learning-style generation forecasts (Solar/Wind) correlated with anticipated weather conditions (irradiance, wind speed, cloud cover).
* **Grid Peak Hour Warnings**: Automated detection of impending peak load deficit windows.
* **Weather Telemetry Integration**: Ambient temperature, UV index, and wind velocity feeds.

### 6. 📊 Analytics & Reports ("What happened over a selected period?")
* **Audit & Compliance Reporting**: Daily, Weekly, and Monthly performance aggregations.
* **Key Metrics Summary**: Renewable fraction (%), peak demand recorded, curtailment losses, and carbon offsets ($tCO_2$).
* **Export Capability**: Instant report generation and simulated PDF/CSV export.

---

## 🔐 Role-Based Access Control (RBAC)

GridIQ includes a role-gated session management system:

| Role | Default User Credential | Permissions & Capabilities |
| :--- | :--- | :--- |
| **Grid Operator / Admin** | `admin` (any password) | Full access to all dashboards, interactive BESS charge/discharge controls, mode switches, and alarm triage/resolution. |
| **Read-Only Viewer** | `viewer` (any password) | Access to all telemetry, forecasts, and analytics. Control buttons and resolution triggers are safely locked/disabled. |

---

## ⚙️ Software & Simulation Architecture

```
[React Root (App.tsx)]
   ├── [Role Auth Gate (Login.tsx)]
   └── [SimulationProvider (Context)]
         ├── Reactive State (Tickers, SoC, Faults, Net Power)
         └── [Layout Shell]
               ├── [Sidebar (Navigation & Status)]
               ├── [TopBar (Live Toggle, Role Pill, Logout)]
               └── [Dynamic Page Views (Overview, Assets, BESS, Faults, Forecasts, Reports)]
```

### State Management (`src/data/simulation.tsx`)
- Centralized React Context (`SimulationProvider`) driving 2-second simulation intervals.
- Dynamically computes grid generation, net demand, battery charge behavior, and active alert counts.
- Exposes `useSimulation()` hook for clean, decoupled consumption across UI components.

---

## 🔌 Proposed Industrial SCADA Hardware Integration

While GridIQ currently runs on a simulated frontend layer, it is structured to support real-world integration paths:

```
[Physical Sensors / Field Devices]
       │ (Modbus TCP / RTU / DNP3)
       ▼
[Field RTUs & PLCs] (e.g., Siemens S7, Schneider Electric)
       │ (IEC 60870-5-104 / OPC-UA)
       ▼
[SCADA / Industrial IoT Gateway] (e.g., Ignition, ThingsBoard, Kepware)
       │ (MQTT / REST APIs / WebSockets)
       ▼
[Data Ingestion Layer & Time-Series DB] (e.g., FastAPI, InfluxDB, TimescaleDB)
       │ (GraphQL / WebSockets)
       ▼
[GridIQ Dashboard Frontend]
```

---

## 🎨 Design System & Industrial Theme

GridIQ implements an industrial SCADA-inspired UI tailored for utility control rooms:
* **Palette**: Deep forest greens (`#1a3d2f`), SCADA accents (`#2b7650`), slate grays, and high-contrast status colors (Red `#e53e3e`, Amber `#dd6b20`, Blue `#3182ce`).
* **Typography**: Clean, readable sans-serif with monospace styling for sensor numerical telemetry.
* **Component Architecture**: Built with modular cards (`MetricCard`, `ChartCard`), responsive flex/grid layouts, and Lucide icons.

---

## 🚀 Getting Started & Local Development

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0 or higher recommended)
- `npm` (v9.0+)

### Installation & Run

1. Clone the repository:
   ```bash
   git clone https://github.com/kuro-cybet/GridIQ.git
   cd GridIQ
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```

4. Open your browser at `http://localhost:5173`.
   - **Operator login**: Username `admin`, Password `123`
   - **Viewer login**: Username `viewer`, Password `123`

---

## 🐳 Docker Deployment

GridIQ is fully containerized using a multi-stage Alpine build served via lightweight Nginx.

### Build and Run with Docker

```bash
# Build the Docker image
docker build -t gridiq .

# Run the container
docker run -d -p 8080:80 --name gridiq-dashboard gridiq
```

Open `http://localhost:8080` to access the application.

---

## 📁 Project Structure

```
GridIQ/
├── .dockerignore
├── .gitignore
├── Dockerfile
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── src/
│   ├── main.tsx                  # Application entry
│   ├── App.tsx                   # Auth gate & routing shell
│   ├── styles.css                # Industrial SCADA design system
│   ├── components/
│   │   ├── Layout.tsx            # Main application shell
│   │   ├── Sidebar.tsx           # Page navigation & microgrid status
│   │   ├── TopBar.tsx            # Live simulation toggle, alarms, role pill
│   │   └── ui/
│   │       ├── MetricCard.tsx    # Standardized KPI widget
│   │       └── ChartCard.tsx     # Standardized container for charts/tables
│   ├── data/
│   │   └── simulation.tsx        # Central simulation context & state hooks
│   └── pages/
│       ├── Login.tsx             # Role-based login screen
│       ├── Overview.tsx          # Real-time summary dashboard
│       ├── RenewableAssets.tsx   # Generation fleet & asset health
│       ├── Battery.tsx           # Interactive BESS storage visualizer & controls
│       ├── Faults.tsx            # Incident triage & alarm resolution
│       ├── Forecasts.tsx         # 24h predictive horizon & weather telemetry
│       └── Reports.tsx           # Audit compliance & export generation
```

---

## 🎓 Academic Prototype Scope & Roadmap

- [x] Multi-page industrial information architecture with strict visual differentiation
- [x] Frontend dynamic simulation engine for solar, wind, battery, and faults
- [x] Role-Based Access Control (Operator vs. Read-Only Viewer)
- [x] Docker multi-stage deployment configuration
- [x] Mock Backend REST API (Python FastAPI with Swagger OpenAPI docs)
- [ ] Real-time MQTT/WebSocket broker integration for physical hardware SCADA feeds
- [ ] Machine learning model integration for live dynamic forecasting

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
