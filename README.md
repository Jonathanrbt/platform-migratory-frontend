# 🛂 Platform Migratory - Client Frontend

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React Query](https://img.shields.io/badge/-React%20Query-FF4154?style=for-the-badge&logo=react%20query&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare%20Pages-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)

A modern, highly optimized frontend application for **Platform Migratory**, a streamlined portal designed to manage legal visa procedures efficiently. Built with React 19, Vite, and Tailwind CSS 4, this client provides a seamless experience with dedicated interfaces for both legal professionals and their clients.

---

## 📑 Table of Contents
- [✨ Features](#-features)
- [🏗️ Architecture & Structure](#️-architecture--structure)
- [⚙️ Prerequisites](#️-prerequisites)
- [🚀 Installation & Setup](#-installation--setup)
- [🔐 Environment Variables](#-environment-variables)
- [📦 Deployment](#-deployment)
- [🛠️ Tech Stack](#️-tech-stack)

---

## ✨ Features
- **Role-Based Access Control:** Distinct workflows and dashboards for `Lawyers` (Abogados) and `Clients` (Clientes).
- **Google OAuth 2.0 Integration:** Secure and fast authentication using Google credentials.
- **Wizard-based Data Entry:** Intuitive, multi-step forms for client personal data and situational assessments.
- **Document Management:** Built-in PDF viewing and document uploading capabilities.
- **Real-time State Management:** Powered by React Query for efficient server-state synchronization and caching.
- **Type Safety:** End-to-end type safety with TypeScript and Zod schema validations.

---

## 🏗️ Architecture & Structure

The project follows a modular, feature-based architecture to keep the codebase scalable and maintainable. We strictly separate the view layer based on user roles (Lawyer vs. Client).

```text
src/
├── components/       # Reusable UI elements (Buttons, Modals, Cards)
├── contexts/         # Global React contexts (e.g., AuthContext)
├── hooks/            # Custom React hooks wrapping React Query logic
├── pages/            # View layer organized by business logic flows
│   ├── abogado/      # ⚖️ Lawyer flows (Dashboard, Client List, Case Files)
│   ├── cliente/      # 👤 Client flows (Dashboard, Wizard, Family Group)
│   ├── auth/         # 🔒 Authentication pages (Login, Register, Callback)
│   └── common/       # 🤝 Shared views across roles
├── services/         # Axios API interceptors and HTTP request definitions
├── types/            # TypeScript interfaces and type declarations
└── utils/            # Helper functions, formatters, and storage handlers.
```

## ⚙️ Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v18.0.0 or higher recommended)
- npm (v9.0.0 or higher)

## 🚀 Installation & Setup

Clone the repository:

```Bash
git clone [https://github.com/Jonathanrbt/platform-migratory-frontend.git](https://github.com/Jonathanrbt/platform-migratory-frontend.git)
cd platform-migratory-frontend
```

Install dependencies:

```Bash
npm install
```

Configure environment variables:

Copy the example environment file and update it with your credentials:

```Bash
cp .env.example .env
```

Start the development server:

```Bash
npm run dev
```

The application will be available at http://localhost:5173.

## 🔐 Environment Variables

The application requires specific environment variables to communicate with the backend and authentication providers. Reference the .env.example file for the exact format.

| Variable | Description | Example |
|---|---|---|
| VITE_API_URL | Base URL for the backend API. | Dev: `http://localhost:3000/api/v1` · Prod: `https://platform-migratory-backend.onrender.com/api/v1` |
| VITE_GOOGLE_CLIENT_ID | OAuth 2.0 Client ID for Google Authentication. Must match the backend configuration. | your-id.apps.googleusercontent.com |

Setting up Google OAuth:

To obtain your VITE_GOOGLE_CLIENT_ID:

1. Access the Google Cloud Console.
2. Select the project linked to the application.
3. Navigate to "APIs & Services" > "Credentials".
4. Look for the "OAuth 2.0 Client ID" configured as a "Web application".

> Google Cloud Console se sigue usando solo para OAuth (y APIs de Drive/Sheets/Gemini en el backend). El **hosting** del frontend ya no vive en GCP.

## 📦 Deployment

El frontend se despliega como SPA estático en **Cloudflare Pages**, conectado al repo de GitHub.

### Cloudflare Pages (dashboard)

| Setting | Valor |
|---|---|
| Framework preset | Vite |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | 18+ (recomendado 20) |

**Environment variables (Production)** — Vite las inyecta en el build:

- `VITE_API_URL` = `https://platform-migratory-backend.onrender.com/api/v1`
- `VITE_GOOGLE_CLIENT_ID` = el mismo Client ID del backend

El archivo `public/_redirects` hace el fallback SPA (`/* → /index.html`) para que rutas como `/login/success` no den 404.

### Checklist post-deploy (fuera de este repo)

1. Anota la URL `https://<proyecto>.pages.dev`.
2. En **Render** (backend): `FRONTEND_URL` apuntando a esa URL, y CORS permitiendo ese origen.
3. En **Google Cloud Console** (OAuth Web Client): añade el origen `https://<proyecto>.pages.dev` en *Authorized JavaScript origins*. El *Authorized redirect URI* sigue siendo el callback del backend en Render (`.../api/v1/auth/google/callback`).
4. Smoke test: login email, login Google, refresh en una ruta profunda, una llamada API autenticada.
5. Apaga / elimina el servicio Cloud Run del **frontend** cuando Pages esté verificado.

## 🛠️ Tech Stack

Framework: React 19 + Vite 8

Language: TypeScript 5.9

Styling: Tailwind CSS 4 + PostCSS

State Management & Fetching: React Query v5, Axios

Routing: React Router DOM v7

Forms & Validation: React Hook Form + Zod

Authentication: @react-oauth/google

Icons & Documents: Lucide React, React-PDF

Hosting: Cloudflare Pages · API: Render
