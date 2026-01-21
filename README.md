# Trendlytics - Real-Time Data Analytics Platform

Trendlytics is a full-stack monitoring tool designed to demonstrate high-performance data ingestion and visualization, tailored for modern data platforms.

## Tech Stack
- **Backend:** Go (Golang) with Gorilla Mux
- **Frontend:** React, TypeScript, Sass
- **Visuals:** Recharts for real-time plotting
- **Infrastructure:** Docker, Kubernetes ready

## Key Features
- **Scalable Ingestion:** RESTful API designed for high-throughput data points.
- **Real-time Visualization:** Polling-based live updates on a responsive dashboard.
- **Type Safety:** Full TypeScript implementation on the frontend for reliable state management.
- **Modern Styling:** Themed with Sass using preprocessor variables for consistency.

## How to Run
1. Clone the repo.
2. Run `docker-compose up`.
3. Access the dashboard at `http://localhost:3000`.

## Architectural Decisions
- **Go for Backend:** Chosen for its superior concurrency model and performance in data-heavy environments.
- **Sass for Styling:** Used to demonstrate modular CSS architecture and variables.


## Architectural Decisions

### 1. Choice of Go for Backend
Go was selected for the backend due to its superior performance in high-throughput environments. Its native support for concurrency and efficient memory management makes it ideal for building scalable data ingestion APIs, a core requirement for Trendyol's data platforms.

### 2. Event-Driven Architecture Simulation
The `mock_data.py` script mimics an external data stream. This decision was made to demonstrate how the system handles continuous data updates and real-time visualization without relying on static datasets.

### 3. Frontend State Management
React with TypeScript was used to ensure high type-safety. Polling-based updates were implemented as a reliable way to keep the dashboard in sync with the backend, demonstrating a clear understanding of client-server data flow in analytics tools.

### 4. Containerization (Docker)
The inclusion of a `docker-compose.yml` ensures that the entire environment (backend and frontend) is reproducible and environment-agnostic, following modern DevOps and cloud-native standards.