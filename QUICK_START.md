# Quick Start Guide

Get the CRM application up and running in 5 minutes!

## Prerequisites

- Node.js (v16+)
- MongoDB Atlas account (or local MongoDB)

## Setup Steps

### 1. Backend Setup (2 minutes)

```bash
cd server
npm install
```

Create `.env` file:
```env
PORT=5000
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret
```

Start server:
```bash
npm run dev
```

### 2. Seed Database (Optional - 30 seconds)

```bash
npm run seed
```

This creates sample data:
- Admin: `admin@crm.com` / `password123`
- User: `john@crm.com` / `password123`

### 3. Frontend Setup (2 minutes)

```bash
cd client
npm install
npm run dev
```

### 4. Access Application

Open browser: `http://localhost:3000`

## Common Commands

### Backend
```bash
npm start          # Production
npm run dev        # Development
npm run seed       # Seed database
```

### Frontend
```bash
npm run dev        # Development
npm run build      # Production build
npm run preview    # Preview build
```

## Troubleshooting

**Port in use?**
- Backend: Change `PORT` in `.env`
- Frontend: Change port in `vite.config.js`

**MongoDB connection failed?**
- Check connection string
- Verify IP whitelist in MongoDB Atlas

**CORS errors?**
- Ensure backend is running
- Check proxy in `vite.config.js`

## Next Steps

- Read full [README.md](README.md)
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for production setup
- Explore the codebase and customize!

---

**Need help?** Open an issue or check the main README.


