![Project cover](cover.png)

# i-Shop Frontend

A modern, fast, and responsive frontend for the i-Shop platform, built with Next.js 16, React 19, TailwindCSS 4, and Zustand. This application provides a polished landing page, full authentication flow, and seamless communication with the i-Shop backend.

---

## Features

### Modern UI and Animations

* Interactive landing page using Framer Motion
* Particle background with tsparticles
* Gradient and glass-style UI design

### Authentication

* Login and registration pages
* Client-side validation
* Password strength meter
* Automatic redirects after login
* Token handling via Zustand and Axios interceptors

### Optimized Architecture

* Next.js App Router
* Dynamic imports for forms
* Shared UI components
* Domain-based folder structure

### API Integration

* Axios services connected to backend (using `NEXT_PUBLIC_API_BASE`)
* Refresh token system
* Centralized error handling and logout logic

---

## Tech Stack

Frontend technologies include:

* Next.js 16
* React 19
* TailwindCSS 4
* Zustand for state management
* Axios for HTTP requests
* Framer Motion for animations
* tsparticles for visual effects

---

## Installation

Clone the repository:

```bash
git clone <your-repo-url>
cd i-shop-web
```

Install dependencies:

```bash
npm install
# or
yarn install
```

Create an environment file:

```env
NEXT_PUBLIC_API_BASE=http://localhost:8080
```

---

## Running the Project

Start the development server:

```bash
npm run dev
```

Open in the browser:

```
http://localhost:3000
```

---

## Project Structure

```
src/
 ├─ app/
 │   ├─ (auth)/        # Login and register pages
 │   ├─ layout.tsx
 │   ├─ page.tsx       # Landing page
 ├─ features/
 │   ├─ auth/          # Authentication forms and hooks
 ├─ infra/
 │   ├─ services/      # Axios service layer
 ├─ store/             # Zustand store
 ├─ shared/            # UI components
```

---

## API Integration

API base URL:

```ts
const API_BASE = process.env.NEXT_PUBLIC_API_BASE;
```

Authentication endpoints:

* POST `/api/auth/login`
* POST `/api/auth/register`
* POST `/api/auth/refresh`
* POST `/api/auth/logout`

---

## Authentication Flow

1. User submits login credentials
2. Backend returns access and refresh tokens
3. Tokens are stored using Zustand
4. Axios interceptors attach tokens to requests
5. Automatic token refreshing on expiration
6. User is redirected to the dashboard

---

## Linting

```bash
npm run lint
```

---

## Build for Production

```bash
npm run build
npm start
```

---

## License

MIT