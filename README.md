# ReClaim – Resource Recovery Marketplace

A MERN-stack web application that connects individuals and businesses who have reusable or surplus resources with people who need them.

ReClaim encourages resource recovery, reuse, and sustainable consumption through a digital marketplace.

## 🌐 Live Application

- **Frontend:** https://reclaim-marketplace-app.vercel.app
- **Backend:** https://reclaim-api-746y.onrender.com
- **GitHub:** https://github.com/prishu-2005/reclaim-resource-marketplace

## 🎯 Problem Statement

Reusable materials and surplus resources are often discarded because people lack an easy way to connect with others who can use them.

ReClaim addresses this problem by allowing users to list available resources, discover useful materials, and request resources from others.

## ✨ Features

- User registration and login.
- JWT-based authentication.
- Individual and business accounts.
- User profile management.
- Create, edit, and delete resource listings.
- Browse and search available resources.
- Filter resources by category and location.
- Send and manage resource requests.
- Accept or reject incoming requests.
- Track resource availability and quantities.
- Rule-based resource matching.
- Dashboard statistics.
- Transaction history.
- Responsive interface for desktop and mobile.

## 🧠 Matching Algorithm

ReClaim uses a rule-based scoring system to match resources.

| Criteria | Weight |
|---|---:|
| Category | 40% |
| Location | 30% |
| Quantity | 20% |
| Condition | 10% |
| **Total** | **100%** |

The system ranks resources according to these matching criteria.

## 🛠️ Technology Stack
## 📸 Application Screenshots

### Dashboard
![ReClaim Dashboard](screenshots/dashboard.png)

### Marketplace
![ReClaim Marketplace](screenshots/marketplace.png)

### Create Resource
![Create Resource](screenshots/create-resource.png)

### Matching System
![Resource Matching](screenshots/matching.png)

### Transaction History
![Transaction History](screenshots/transactions.png)

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios
- Context API
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Express Validator

### Deployment
- Vercel
- Render
- MongoDB Atlas
- GitHub

## 📁 Project Structure

```text
Re-Claim/
│
├── client/
│   └── src/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── app.js
│   └── server.js
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/prishu-2005/reclaim-resource-marketplace.git
cd reclaim-resource-marketplace
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/profile` | Get profile |
| PUT | `/api/profile` | Update profile |
| GET | `/api/resources` | Get resources |
| POST | `/api/resources` | Create resource |
| GET | `/api/resources/my-listings` | Get own listings |
| GET | `/api/resources/:id