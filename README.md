# CRM Full-Stack MERN Application

A modern, feature-rich Customer Relationship Management (CRM) application built with the MERN stack (MongoDB, Express, React, Node.js). This application provides comprehensive lead management, contact tracking, account management, deal pipeline visualization, and activity logging.

## ✨ Features

### Core Features
- 🔐 **JWT Authentication** - Secure login/register with access & refresh tokens
- 👥 **User Management** - Role-based access control (Admin/User)
- 🎯 **Lead Management** - Track leads with status workflow and conversion
- 📇 **Contact Management** - Manage contacts with account relationships
- 🏢 **Account Management** - Organize company accounts with related contacts & deals
- 🤝 **Deal Pipeline** - Kanban board with drag-and-drop deal stages
- 📅 **Activity Tracking** - Log calls, meetings, and emails linked to leads/contacts/deals
- 📊 **Dashboard** - Overview with statistics and charts

### UI/UX Features
- 🎨 **Modern UI** - Built with Tailwind CSS
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- ⚡ **Skeleton Loaders** - Smooth loading states
- 🔔 **Toast Notifications** - User-friendly feedback for all actions
- ✅ **Form Validation** - Real-time validation with error messages
- 🗑️ **Confirm Dialogs** - Safe deletion with confirmation modals
- 📭 **Empty States** - Helpful messages when no data exists
- 🎭 **Smooth Animations** - Enhanced user experience

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **dotenv** - Environment variable management

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Recharts** - Data visualization

## 📁 Project Structure

```
CRM/
├── server/                      # Backend
│   ├── config/                  # Configuration files
│   │   ├── db.js               # MongoDB connection
│   │   └── jwt.js              # JWT configuration
│   ├── controllers/            # Route controllers
│   │   ├── authController.js
│   │   ├── leadController.js
│   │   ├── contactController.js
│   │   ├── accountController.js
│   │   ├── dealController.js
│   │   ├── activityController.js
│   │   └── ...
│   ├── middleware/             # Custom middleware
│   │   ├── auth.js             # JWT authentication
│   │   ├── authorize.js        # Role-based access
│   │   └── errorHandler.js     # Error handling
│   ├── models/                 # Mongoose models
│   │   ├── User.js
│   │   ├── Lead.js
│   │   ├── Contact.js
│   │   ├── Account.js
│   │   ├── Deal.js
│   │   ├── Activity.js
│   │   └── RefreshToken.js
│   ├── routes/                 # API routes
│   │   ├── authRoutes.js
│   │   ├── leadRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── accountRoutes.js
│   │   ├── dealRoutes.js
│   │   ├── activityRoutes.js
│   │   └── dashboardRoutes.js
│   ├── scripts/                # Utility scripts
│   │   └── seed.js             # Database seeding
│   ├── server.js               # Entry point
│   └── package.json
│
└── client/                     # Frontend
    ├── src/
    │   ├── components/         # Reusable components
    │   │   ├── Sidebar.jsx
    │   │   ├── Header.jsx
    │   │   ├── LeadModal.jsx
    │   │   ├── DealModal.jsx
    │   │   ├── KanbanBoard.jsx
    │   │   ├── ActivityForm.jsx
    │   │   ├── ActivityTimeline.jsx
    │   │   ├── Toast.jsx
    │   │   ├── ConfirmDialog.jsx
    │   │   ├── EmptyState.jsx
    │   │   └── SkeletonLoader.jsx
    │   ├── context/            # React Context
    │   │   ├── AuthContext.jsx
    │   │   └── ToastContext.jsx
    │   ├── hooks/              # Custom hooks
    │   │   └── useAuth.js
    │   ├── layouts/            # Layout components
    │   │   ├── Layout.jsx
    │   │   └── SaaSLayout.jsx
    │   ├── pages/              # Page components
    │   │   ├── Dashboard.jsx
    │   │   ├── Leads.jsx
    │   │   ├── Contacts.jsx
    │   │   ├── ContactDetail.jsx
    │   │   ├── Accounts.jsx
    │   │   ├── AccountDetail.jsx
    │   │   ├── Deals.jsx
    │   │   └── Activities.jsx
    │   ├── services/           # API services
    │   │   ├── authService.js
    │   │   ├── leadService.js
    │   │   ├── contactService.js
    │   │   ├── accountService.js
    │   │   ├── dealService.js
    │   │   └── activityService.js
    │   ├── App.jsx             # Main app component
    │   ├── main.jsx            # Entry point
    │   └── index.css           # Global styles
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB Atlas account** (or local MongoDB instance)

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd CRM
```

2. **Backend Setup**

```bash
cd server
npm install
```

3. **Create environment file**

Create a `.env` file in the `server` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=15m
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production
JWT_REFRESH_EXPIRE=7d
```

4. **Seed the database (Optional)**

Populate the database with sample data:

```bash
npm run seed
```

This will create:
- 3 users (1 admin, 2 regular users)
- 2 accounts
- 2 contacts
- 3 leads
- 4 deals
- 5 activities

**Default Login Credentials:**
- Admin: `admin@crm.com` / `password123`
- User 1: `john@crm.com` / `password123`
- User 2: `jane@crm.com` / `password123`

5. **Start the backend server**

```bash
npm run dev
```

The server will run on `http://localhost:5000`

6. **Frontend Setup**

Open a new terminal:

```bash
cd client
npm install
```

7. **Start the frontend**

```bash
npm run dev
```

The client will run on `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints

- **POST** `/api/auth/register` - Register a new user
  - Body: `{ name, email, password }`
  - Returns: User object, access token, and refresh token

- **POST** `/api/auth/login` - Login user
  - Body: `{ email, password }`
  - Returns: User object, access token, and refresh token

- **GET** `/api/auth/me` - Get current user (Protected)
  - Headers: `Authorization: Bearer <access_token>`
  - Returns: User object

- **POST** `/api/auth/refresh` - Refresh access token
  - Body: `{ refreshToken }`
  - Returns: New access token

- **POST** `/api/auth/logout` - Logout (invalidate refresh token)
  - Body: `{ refreshToken }`

- **POST** `/api/auth/logout-all` - Logout from all devices (Protected)

### Lead Endpoints

- **GET** `/api/leads` - Get all leads (Protected)
  - Query params: `status`, `assignedTo`
  
- **GET** `/api/leads/:id` - Get single lead (Protected)

- **POST** `/api/leads` - Create lead (Protected)
  - Body: `{ firstName, lastName, email, phone, company, jobTitle, status, source, assignedTo, notes }`

- **PUT** `/api/leads/:id` - Update lead (Protected)

- **DELETE** `/api/leads/:id` - Delete lead (Protected)

- **POST** `/api/leads/:id/convert` - Convert lead to account, contact, and deal (Protected)
  - Body: `{ dealName, dealAmount, closeDate }`

### Contact Endpoints

- **GET** `/api/contacts` - Get all contacts (Protected)
- **GET** `/api/contacts/:id` - Get single contact (Protected)
- **POST** `/api/contacts` - Create contact (Protected)
- **PUT** `/api/contacts/:id` - Update contact (Protected)
- **DELETE** `/api/contacts/:id` - Delete contact (Protected)

### Account Endpoints

- **GET** `/api/accounts` - Get all accounts (Protected)
- **GET** `/api/accounts/:id` - Get single account with related contacts & deals (Protected)
- **POST** `/api/accounts` - Create account (Protected)
- **PUT** `/api/accounts/:id` - Update account (Protected)
- **DELETE** `/api/accounts/:id` - Delete account (Protected)

### Deal Endpoints

- **GET** `/api/deals` - Get all deals (Protected)
- **GET** `/api/deals/:id` - Get single deal (Protected)
- **POST** `/api/deals` - Create deal (Protected)
- **PUT** `/api/deals/:id` - Update deal (Protected)
- **PATCH** `/api/deals/:id/stage` - Update deal stage (Protected)
- **DELETE** `/api/deals/:id` - Delete deal (Protected)

### Activity Endpoints

- **GET** `/api/activities` - Get all activities (Protected)
  - Query params: `lead`, `contact`, `deal`, `type`, `assignedTo`
- **GET** `/api/activities/:id` - Get single activity (Protected)
- **POST** `/api/activities` - Create activity (Protected)
- **PUT** `/api/activities/:id` - Update activity (Protected)
- **DELETE** `/api/activities/:id` - Delete activity (Protected)

### Dashboard Endpoints

- **GET** `/api/dashboard/stats` - Get dashboard statistics (Protected)

### Health Check

- **GET** `/api/health` - Server health check
  - Returns: `{ success: true, message: "Server is running", timestamp }`

## 🔒 Security Features

- **Password Hashing** - All passwords are hashed using bcrypt before storage
- **JWT Authentication** - Secure token-based authentication
- **Refresh Tokens** - Long-lived refresh tokens with automatic rotation
- **Protected Routes** - API endpoints require valid JWT tokens
- **CORS Configuration** - Secure cross-origin requests
- **Error Handling** - Comprehensive error handling without exposing sensitive data
- **Input Validation** - Server-side validation for all inputs

## 🏗️ Production Build

### Backend Production Build

1. **Set environment variables**

Ensure your production `.env` file has:
```env
NODE_ENV=production
PORT=5000
MONGO_URI=your-production-mongodb-uri
JWT_SECRET=your-production-secret-key
JWT_REFRESH_SECRET=your-production-refresh-secret
```

2. **Start production server**

```bash
npm start
```

Or use a process manager like PM2:

```bash
npm install -g pm2
pm2 start server.js --name crm-api
pm2 save
pm2 startup
```

### Frontend Production Build

1. **Build for production**

```bash
cd client
npm run build
```

This creates an optimized production build in the `dist` directory.

2. **Preview production build locally**

```bash
npm run preview
```

3. **Deploy to production**

You can deploy the `dist` folder to:
- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop the `dist` folder
- **AWS S3 + CloudFront**: Upload to S3 bucket
- **Nginx**: Serve the `dist` folder

### Example Nginx Configuration

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/crm/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Environment Variables for Production

**Backend (.env)**
```env
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/db?retryWrites=true&w=majority
JWT_SECRET=generate-a-strong-random-secret-key-here
JWT_EXPIRE=15m
JWT_REFRESH_SECRET=generate-a-strong-random-refresh-secret-here
JWT_REFRESH_EXPIRE=7d
```

**Frontend** - Update API base URL in `client/src/services/authService.js`:
```javascript
const API_URL = process.env.VITE_API_URL || 'https://your-api-domain.com/api';
```

Create `client/.env.production`:
```env
VITE_API_URL=https://your-api-domain.com/api
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] User registration and login
- [ ] Lead creation, update, and deletion
- [ ] Lead conversion to account/contact/deal
- [ ] Contact management
- [ ] Account management with relationships
- [ ] Deal pipeline with drag-and-drop
- [ ] Activity creation and timeline
- [ ] Dashboard statistics
- [ ] Mobile responsiveness
- [ ] Form validation
- [ ] Error handling

## 🐛 Error Handling

The application includes comprehensive error handling:

- **Backend**: Centralized error handler middleware catches and formats all errors
- **Frontend**: Toast notifications for user-friendly error messages
- **API Errors**: Proper HTTP status codes and error messages
- **Validation Errors**: Field-specific validation messages
- **Network Errors**: Graceful handling of connection issues

## 📝 Scripts

### Backend Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database with sample data

### Frontend Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🔧 Troubleshooting

### MongoDB Connection Issues
- Verify your MongoDB connection string is correct
- Check if your IP address is whitelisted in MongoDB Atlas
- Ensure your MongoDB cluster is running
- Verify network connectivity

### Port Already in Use
- Change the PORT in the `.env` file
- For frontend, modify the port in `vite.config.js`
- Kill the process using the port: `lsof -ti:5000 | xargs kill`

### CORS Errors
- Ensure the backend server is running
- Check that the proxy configuration in `vite.config.js` is correct
- Verify CORS settings in `server.js`

### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear build cache: `rm -rf dist`
- Check Node.js version compatibility

### Authentication Issues
- Verify JWT secrets are set correctly
- Check token expiration settings
- Ensure refresh token is being stored properly

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, please open an issue in the repository or contact the development team.

## 🎯 Roadmap

Future enhancements:
- [ ] Email notifications
- [ ] Advanced reporting and analytics
- [ ] Document management
- [ ] Calendar integration
- [ ] Mobile app (React Native)
- [ ] Real-time updates (WebSockets)
- [ ] Advanced search and filters
- [ ] Export functionality (PDF, Excel)
- [ ] Custom fields and workflows
- [ ] Integration with third-party services

---

**Built with ❤️ using the MERN stack**
