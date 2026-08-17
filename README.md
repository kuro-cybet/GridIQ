# GridIQ — Smart Renewable Energy Grid Dashboard

A Vite + React + TypeScript software-only prototype for the Smart Renewable Energy Grid Management Platform.

## Scope

This prototype intentionally does **not** require physical solar panels, wind turbines, batteries, PLCs, RTUs, generators, or SCADA hardware. All operational values are simulated in the frontend.

The UI demonstrates how the software layer would present:
- renewable generation and grid demand
- asset health
- battery state and simulated charge cycle
- AI-style energy forecast
- faults and alerts
- proposed sensor → RTU/PLC → SCADA → data processing → dashboard flow

## Run

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal.

## Production build

```bash
npm run build
npm run preview
```

## Docker

```bash
docker compose up --build
```

Open `http://localhost:8080`.

## Future architecture

Simulated data can later be replaced by:

Sensors → RTU/PLC → SCADA → Data Ingestion/API → Processing/AI → Database → React Dashboard

The current implementation is intentionally software-only for the academic prototype.
