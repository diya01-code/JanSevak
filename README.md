# JanSevak Platform

JanSevak is a comprehensive, open-source Government Scheme & Scholarship discovery platform for the citizens of India. Built to bridge the gap between people and progress, JanSevak leverages AI-driven guidance, direct integration with the myScheme.gov.in official API, and a highly accessible UI supporting 29 local languages.

## Features
- **Intelligent Eligibility Engine**: A multi-step guided form that matches user profiles to over 500+ Central and State Government Schemes.
- **Live API Integration**: Fetches real-time scheme data directly from `api.myscheme.gov.in`.
- **Accessibility First**: Designed with a premium, responsive glassmorphism aesthetic, robust color contrast, and multi-language support (29 Indian languages).
- **Citizen Utilities**: Features a Common Service Centre (CSC) Locator, WhatsApp sharing, application tracking, and secure "Leaving Portal" warnings.
- **Admin Control Panel**: Manage scheme details, overview portal statistics, and monitor broken links from a centralized dashboard.

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Framer Motion
- **Internationalization:** `react-i18next`
- **State Management:** React Hooks + LocalStorage (ready for MongoDB integration)

## Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/jansevak.git
cd jansevak
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Copy the `.env.example` file to `.env` and configure the necessary keys:
```bash
cp .env.example .env
```

### 4. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Deployment

This project is fully optimized for deployment on Vercel.

1. Push your code to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository.
4. Set the Environment Variables (`NEXT_PUBLIC_ADMIN_PASSWORD`, etc.).
5. Click **Deploy**.

## Security & Maintenance
- Ensure `NEXT_PUBLIC_ADMIN_PASSWORD` is changed from the default.
- Never commit the `.env` file containing API keys or database URIs to public repositories.
- Keep the `npm` packages updated to prevent security vulnerabilities.

---
*Built for a Digital India.*
