# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Backend Development (`BackEnd/`)
- **Run server locally**:
  ```bash
  cd BackEnd
  python -m venv .venv
  source .venv/Scripts/activate  # Or .venv/Scripts/activate if on bash
  pip install -r requirements.txt
  uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
  ```
- **Run tests / linting**:
  No test suite or linter is configured in `requirements.txt`; tests can be run via `pytest` if added to the project later.

### Frontend Development
- **Main Admin / POS Frontend** (`frontend-managament/`):
  ```bash
  cd frontend-managament
  npm install
  npm run dev
  ```
- **Public Store Frontend** (`FrontEnd-Store/`):
  ```bash
  cd FrontEnd-Store
  npm install
  npm run dev
  ```

---

## High-Level Architecture & Structure

This repository contains the multi-module project **BoutiqueSabores v2.0**:

1. **`BackEnd/`**: FastAPI asynchronous web backend backed by MongoDB (Motor driver).
   - **`app/api/routes/`**: FastAPI routers for users, auth, products, orders, cash registers, cash movements, stock movements, promotions, settings, invoicing, audit logs, media, notifications, store, public store, and print agents.
   - **`app/services/`**: Core business logic layer (e.g., `order_service.py`, `product_service.py`, `store_service.py`, `store_customer_service.py`, `sales_analytics_service.py`).
   - **`app/repositories/`**: Data access repositories abstracting MongoDB collections (`products`, `orders`, `order_items`, `online_orders`, `store_customers`, `cash_registers`, `cash_movements`, `stock_movements`, `users`, `auth_sessions`, `print_agents`, etc.).
   - **`app/schema/`**: Pydantic data validation and serialization schemas.
   - **`app/database/`**: Motor connection handler, unique/sparse index definition (`indexes.py`), and initial database seeding (`seed.py`).
   - **`app/websocket/`**: WebSocket gateway supporting real-time POS updates and the MAG Print Agent universal architecture (pairing codes, SHA-256 code hashing, WebSocket device control).
   - **`docs/`**: Comprehensive technical documentation (`STORE_ARQUITECTURA_CUENTAS_Y_REEMBOLSOS.md`, `DEPLOYMENT.md`, `SECURITY-PWA-NOTIFICATIONS.md`, `STORE_RANKINGS_Y_ANALITICA.md`, etc.).

2. **`frontend-managament/`**: Administrative and POS frontend application.
3. **`FrontEnd-Store/`**: Customer-facing online store frontend.
