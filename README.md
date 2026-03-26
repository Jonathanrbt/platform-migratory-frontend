# 🛂 Platform Migratory - Client Frontend

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React Query](https://img.shields.io/badge/-React%20Query-FF4154?style=for-the-badge&logo=react%20query&logoColor=white)
![Google Cloud](https://img.shields.io/badge/GoogleCloud-%234285F4.svg?style=for-the-badge&logo=google-cloud&logoColor=white)
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)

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
- Docker (For local containerized deployment)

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
| VITE_API_URL | Base URL for the backend API server. Typically http://localhost:3000/api/v1 in development. | http://localhost:3000/api/v1 |
| VITE_GOOGLE_CLIENT_ID | OAuth 2.0 Client ID for Google Authentication. Must match the backend configuration. | your-id.apps.googleusercontent.com |

Setting up Google OAuth:

To obtain your VITE_GOOGLE_CLIENT_ID:

1. Access the Google Cloud Console.
2. Select the project linked to the application.
3. Navigate to "APIs & Services" > "Credentials".
4. Look for the "OAuth 2.0 Client ID" configured as a "Web application".

## 📦 Deployment

This project is prepared to be containerized with Docker and deployed on Google Cloud Services (e.g., Google Cloud Run or Google Kubernetes Engine).

Production Build

To generate the static production files locally:

```Bash
npm run build
```

This will run the TypeScript compiler and Vite's build process, outputting the optimized assets into the dist/ folder.

(Note: Dockerfile and CI/CD pipeline configurations will be maintained in the .github or deployment directories).

## 🛠️ Tech Stack

Framework: React 19 + Vite 8

Language: TypeScript 5.9

Styling: Tailwind CSS 4 + PostCSS

State Management & Fetching: React Query v5, Axios

Routing: React Router DOM v7

Forms & Validation: React Hook Form + Zod

Authentication: @react-oauth/google

Icons & Documents: Lucide React, React-PDF
