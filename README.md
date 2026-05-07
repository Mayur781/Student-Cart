# 📚 Student Cart

A full-stack student marketplace for buying and selling second-hand books. Built with the MERN stack, Socket.io for real-time chat, and Cloudinary for image storage.

## Tech Stack

- **Frontend:** React 18 + Vite, Tailwind CSS, Framer Motion
- **Backend:** Node.js + Express
- **Database:** MongoDB Atlas (Mongoose)
- **Real-time:** Socket.io
- **Auth:** JWT
- **Images:** Cloudinary

## Features

- 🔐 User authentication (register/login)
- 📖 Upload book listings with images
- 🔍 Browse & search with filters
- 💬 Real-time chat between buyers & sellers
- 🏫 College-based marketplace (AVCOE, JSPM, PCCOE, COEP, MIT-WPU, DY Patil)
- ❤️ Wishlist functionality
- 📱 Fully responsive UI

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Cloudinary account

### Setup

1. **Clone & configure environment:**
   ```bash
   cp .env.example server/.env
   # Edit server/.env with your MongoDB URI, JWT secret, and Cloudinary credentials
   ```

2. **Install dependencies:**
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

3. **Run development servers:**
   ```bash
   # Terminal 1 — Backend
   cd server && npm run dev

   # Terminal 2 — Frontend
   cd client && npm run dev
   ```

4. **Open** http://localhost:5173

## Project Structure

```
NEWSTUDENTCART/
├── client/          # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   └── ...
├── server/          # Express backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── socket/
│   └── utils/
└── ...
```
