# Inventory Transfer Management System — Frontend

React + Vite frontend for the Inventory Transfer Management System.

## Tech Stack
- **React 19** (JSX, hooks)
- **Vite 8** (dev server, build tool)
- **React Router v7** (client-side routing)
- **Axios** (HTTP client)
- **CSS3** (custom design system, no UI framework)

## Prerequisites
- Node.js 18+
- Spring Boot backend running on **port 8080**

## Setup & Start

```bash
# From the inventory-frontend directory:
npm install
npm run dev
```

App opens at: **http://localhost:5173**

## How It Works

The Vite dev server proxies all `/api` requests to `http://localhost:8080`.
This means CORS is handled transparently — the browser sees all requests as same-origin.

## Backend API Contract

| Method | Endpoint                          | Description                   |
|--------|-----------------------------------|-------------------------------|
| GET    | `/api/transfers`                  | Get all transfers             |
| GET    | `/api/transfers/:id`              | Get transfer by ID            |
| POST   | `/api/transfers`                  | Create a new transfer         |
| PUT    | `/api/transfers/:id/status`       | Update transfer status        |
| DELETE | `/api/transfers/:id`              | Delete transfer (FAILED only) |

## Transfer Model Fields

| Field                 | Type    | Notes                                    |
|-----------------------|---------|------------------------------------------|
| `transferId`          | int     | Auto-generated                           |
| `itemName`            | String  | Required                                 |
| `quantity`            | int     | Required, must be > 0                    |
| `sourceLocation`      | String  | Required                                 |
| `destinationLocation` | String  | Required, must differ from source        |
| `transferDate`        | String  | Required (format: YYYY-MM-DD)            |
| `status`              | String  | PENDING / IN_TRANSIT / COMPLETED / FAILED|

## Project Structure

```
src/
  components/       # Reusable UI components
  contexts/         # React contexts (Toast)
  layouts/          # App layout wrapper
  pages/            # Route-level page components
  services/         # Axios API service layer
  styles/           # Global CSS design system
  utils/            # Shared utilities
  App.jsx           # Router + providers
  main.jsx          # Entry point
```

## Pages & Routes

| Route              | Page                 | Description                        |
|--------------------|----------------------|------------------------------------|
| `/`                | → redirect           | Redirects to `/dashboard`          |
| `/dashboard`       | Dashboard            | Stats, charts, recent transfers    |
| `/transfers`       | All Transfers        | Table with search & filter         |
| `/transfers/new`   | Create Transfer      | Form to create a new transfer      |
| `/transfers/:id`   | Transfer Details     | View, update status, delete        |

## Build for Production

```bash
npm run build
# Output: dist/
```
