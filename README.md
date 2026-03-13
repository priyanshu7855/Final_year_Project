# Airport Lost & Found Inventory Management System

A production-ready web application for managing lost and found items at airports, featuring AI-powered matching, claim workflows, and comprehensive admin controls.

## 🚀 Features

### For Passengers
- **Report Lost Items**: Submit detailed descriptions of lost belongings
- **AI-Powered Matching**: Automatic matching with found items using OpenAI embeddings
- **Search Found Items**: Browse and filter through found inventory
- **Claim Tracking**: Track claim status in real-time
- **Secure Authentication**: JWT-based authentication system

### For Administrators
- **Dashboard**: Overview of inventory and claims statistics
- **Add Found Items**: Register new items to the inventory
- **Claims Management**: Review and approve/reject claims
- **Inventory Control**: Full CRUD operations on found items

## 🛠️ Tech Stack

### Backend
- **Node.js** + **Express.js**: REST API server
- **MongoDB**: Database for storing items, users, and claims
- **JWT**: Secure authentication
- **OpenAI API**: AI-powered text similarity matching
- **Bcrypt**: Password hashing

### Frontend
- **React.js**: UI framework
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **Lucide React**: Icon library
- **date-fns**: Date formatting

## 📋 Prerequisites

Before running this application, ensure you have:

- **Node.js** (v16 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)
- **OpenAI API Key** (for AI matching feature)

## 🔧 Installation & Setup

### 1. Clone or Navigate to Project Directory

```bash
git clone "https://github.com/priyanshu7855/Final_year_Project"
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
```

Edit the `.env` file with your configuration:

```env
PORT=5000
NODE_ENV=development

# MongoDB Configuration
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/airport-lost-found
# For MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/airport-lost-found

# JWT Secret (change this!)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# OpenAI API Key
OPENAI_API_KEY=your-openai-api-key-here

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install
```

## 🚀 Running the Application

### Start MongoDB (if using local installation)

```bash
# Windows
mongod

# macOS/Linux
sudo systemctl start mongod
```

### Start Backend Server

```bash
# From backend directory
cd backend
npm start
```

The backend API will run on `http://localhost:5000`

### Start Frontend Development Server

```bash
# From frontend directory (in a new terminal)
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

## 👤 Default User Accounts

You'll need to register accounts through the application. You can create:

1. **Passenger Account**: Regular user who can report lost items and make claims
2. **Admin Account**: Select "Admin" role during registration to manage inventory and claims

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Lost Items
- `POST /api/lost-items/create` - Report lost item
- `GET /api/lost-items/user/:userId` - Get user's lost items
- `GET /api/lost-items/:id` - Get single lost item
- `PUT /api/lost-items/:id` - Update lost item
- `DELETE /api/lost-items/:id` - Delete lost item

### Found Items
- `POST /api/found-items/create` - Add found item (Admin only)
- `GET /api/found-items/all` - Get all found items (with filters)
- `GET /api/found-items/:id` - Get single found item
- `PUT /api/found-items/:id` - Update found item (Admin only)
- `DELETE /api/found-items/:id` - Delete found item (Admin only)

### Claims
- `POST /api/claims/create` - Create new claim
- `GET /api/claims/user/:userId` - Get user's claims
- `GET /api/claims/all` - Get all claims (Admin only)
- `PUT /api/claims/:id/status` - Update claim status (Admin only)

### AI Matching
- `POST /api/matching/find-matches` - Find potential matches for lost item

## 🎨 UI Features

- **Airport-Themed Design**: Professional blue/gray color scheme
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Status Badges**: Color-coded status indicators
- **Dashboard Cards**: Interactive statistics cards
- **Search & Filters**: Advanced filtering options
- **Modal Dialogs**: Clean claim submission interface

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Role-based access control (Passenger/Admin)
- Protected API routes
- Input validation and sanitization

## 🤖 AI Matching

The system uses OpenAI's text embedding API to match lost items with found inventory:

1. When a lost item is reported, the system generates embeddings for its description
2. Compares with embeddings of all found items in the same category
3. Calculates cosine similarity scores
4. Returns top matches with similarity > 30%
5. Falls back to keyword matching if OpenAI API is unavailable

## 📝 Environment Variables

### Backend (.env)
- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `OPENAI_API_KEY`: OpenAI API key for AI matching
- `FRONTEND_URL`: Frontend URL for CORS

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in `.env`
- For Atlas, ensure IP whitelist is configured

### OpenAI API Issues
- Verify API key is correct
- Check API quota/billing
- System will fall back to keyword matching if API fails

### Port Already in Use
- Change `PORT` in backend `.env`
- Update proxy in frontend `vite.config.js`

## 📦 Building for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## 🤝 Contributing

This is a demonstration project. Feel free to fork and modify for your needs.

## 📄 License

ISC

## 👨‍💻 Support

For issues or questions, please check the troubleshooting section or review the code comments.

---

**Built with ❤️ for Airport Lost & Found Management**
