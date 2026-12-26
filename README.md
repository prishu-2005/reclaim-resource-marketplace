# ReClaim – Resource Recovery Marketplace ♻️

**A MERN-stack marketplace that connects individuals and businesses to exchange reusable and surplus resources instead of sending them to waste.**

ReClaim is a full-stack web application designed to encourage resource reuse and support a more sustainable approach to waste management. Users can list available materials, discover resources offered by others, send requests, and manage exchanges through a single platform.

## 🌐 Live Application

**Live Demo:** https://reclaim-marketplace-app.vercel.app

**GitHub Repository:** https://github.com/prishu-2005/reclaim-resource-marketplace

---

## 📌 Project Overview

Many reusable materials are discarded simply because people and businesses do not have an easy way to find someone who needs them.

ReClaim addresses this problem by providing a marketplace where users can:

- List surplus or reusable resources.
- Browse resources posted by other users.
- Request materials from resource owners.
- Accept or reject incoming requests.
- Track accepted exchanges and transaction history.
- Discover relevant resources through a matching system.

The application supports both individual and business accounts.

## ✨ Key Features

### 1. User Authentication
- User registration and login.
- Individual and business account types.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected application routes.

### 2. Resource Marketplace
- Browse available resources.
- View individual resource details.
- Search and discover reusable materials.
- View resource owner information.
- Filter resource availability through the marketplace.

### 3. Resource Management
- Create resource listings.
- Edit existing listings.
- Delete listings.
- Manage resource quantities and availability.
- View personal listings through My Listings.

### 4. Resource Requests
- Send requests for available resources.
- Specify requested quantities.
- Include an optional message.
- View received and sent requests.
- Accept or reject incoming requests.
- Track request status.

### 5. Resource Matching
ReClaim includes a rule-based matching system that calculates a relevance score using four factors:

| Matching Factor | Weight |
|---|---:|
| Category | 40% |
| Location | 30% |
| Quantity | 20% |
| Condition | 10% |
| **Total** | **100%** |

The system uses these factors to help users discover potentially relevant resources.

### 6. Dashboard
- View resource and request statistics.
- Monitor marketplace activity.
- Access important application sections.

### 7. Transaction Management
- View accepted and completed exchanges.
- Track transaction history.
- Mark eligible transactions as completed.

### 8. User Profile
- View profile information.
- Update personal details.
- Manage account information.

---

## 🛠️ Technology Stack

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
- JavaScript (ES Modules)
- MongoDB
- Mongoose
- JWT
- bcryptjs
- express-validator
- CORS
- dotenv

### Deployment and Tools
- Git and GitHub
- Vercel – Frontend deployment
- Render – Backend deployment
- MongoDB Atlas – Database hosting
- Visual Studio Code
- Code0 – AI-assisted development

---

## 🏗️ Project Architecture

ReClaim follows a frontend-backend architecture.

```text
ReClaim/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── screenshots/
├── .gitignore
└── README.md
```

The frontend communicates with the Express REST API using Axios. The backend processes requests, applies authentication and authorization checks, and interacts with MongoDB through Mongoose.

---

## 🗄️ Database Models

The application uses MongoDB with Mongoose models.

### User
Stores:
- Name
- Email
- Hashed password
- Account role
- Phone number
- Location
- Profile information

### Resource
Stores:
- Resource title and description
- Category
- Total and available quantity
- Unit
- Condition
- Location
- Images
- Owner reference
- Availability status

### ResourceRequest
Stores information about resource requests, including:
- Requester
- Resource
- Requested quantity
- Message
- Request status

---

## 🔌 API Endpoints

All endpoints use the `/api` base