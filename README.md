# QuantityMeasurementApp-Frontend

– A React.js conversion of the original vanilla HTML/CSS/JS frontend.

## Tech Stack

- **React 18** with hooks
- **React Router v6** for client-side routing
- **Context API** for auth + toast state
- All original CSS preserved exactly

## Project Structure

```
src/
├── api/
│   └── client.js          # All API calls (mirrors original api-client.js)
├── context/
│   ├── AuthContext.jsx     # JWT + profile state
│   └── ToastContext.jsx    # Toast notification system
├── components/
│   ├── Navbar.jsx          # Sticky top navbar with active links
│   ├── ProtectedRoute.jsx  # Auth guard (replaces auth-guard.js)
│   ├── AuthBrand.jsx       # Left branding panel (shared across auth pages)
│   └── PasswordInput.jsx   # Reusable password field with toggle
├── pages/
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── ForgotPasswordPage.jsx
│   ├── DashboardPage.jsx
│   ├── MeasurePage.jsx
│   ├── HistoryPage.jsx
│   └── ProfilePage.jsx
├── App.jsx                 # Routes definition
├── index.js                # Entry point
└── index.css               # All styles (consolidated from original CSS files)
```

## Routes

| Path               | Page            | Protected |
| ------------------ | --------------- | --------- |
| `/login`           | Login           | No        |
| `/register`        | Register        | No        |
| `/forgot-password` | Forgot Password | No        |
| `/dashboard`       | Dashboard       | Yes       |
| `/measure`         | Measure         | Yes       |
| `/history`         | History         | Yes       |
| `/profile`         | Profile         | Yes       |

## Getting Started

```bash
npm install
npm start
```

The app will run at `http://localhost:3000`.  
Make sure your backend is running at `http://localhost:8080`.
