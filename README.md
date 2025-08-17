# WWE Web Project 🏆

A full-stack web application for managing WWE wrestlers and events, built with React, TypeScript, and ASP.NET Core.

## 🚀 Features

### Frontend (React + TypeScript)
- **User Authentication**: Sign up and sign in functionality
- **Wrestler Management**: Add, view, and manage WWE wrestlers
- **Event Tracking**: Browse and view WWE events
- **Protected Routes**: Secure areas requiring authentication
- **Responsive Design**: Modern UI built with Tailwind CSS
- **Event Gallery**: View upcoming WWE events with beautiful imagery

### Backend (ASP.NET Core)
- **RESTful API**: Clean API endpoints for all operations
- **JWT Authentication**: Secure token-based authentication
- **Entity Framework Core**: Database management with SQLite
- **File Upload**: Image upload functionality for wrestlers
- **CORS Configuration**: Frontend-backend integration
- **Swagger Documentation**: API documentation and testing

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router DOM** - Navigation
- **Tailwind CSS** - Styling
- **Headless UI** - Accessible UI components
- **Heroicons** - Icon library

### Backend
- **ASP.NET Core 9** - Web framework
- **Entity Framework Core** - ORM
- **SQLite** - Database
- **JWT Bearer Authentication** - Security
- **Swagger/OpenAPI** - API documentation

## 📁 Project Structure

```
wwe web project/
├── wwe-project/           # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── api/          # API configuration
│   │   ├── assets/       # Static assets
│   │   └── ...           # Pages and utilities
│   ├── public/           # Public assets (event images)
│   └── package.json      # Dependencies and scripts
│
└── wwe-backend-project/   # Backend ASP.NET Core API
    ├── Controllers/       # API controllers
    ├── Models/           # Data models
    ├── DTOs/             # Data transfer objects
    ├── Data/             # Database context
    ├── Services/         # Business logic
    ├── Migrations/       # Database migrations
    └── wwwroot/          # Static file serving
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **.NET 9 SDK**
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Abdulkhaliq-84/wwe-project-web.git
   cd wwe-project-web
   ```

2. **Setup Backend**
   ```bash
   cd wwe-backend-project
   dotnet restore
   dotnet ef database update
   dotnet run
   ```
   The API will be available at `https://localhost:7123`

3. **Setup Frontend**
   ```bash
   cd ../wwe-project
   npm install
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`

## 🔧 Configuration

### Backend Configuration
- **Database**: SQLite database (`wwe.db`) is created automatically
- **JWT Settings**: Configure in `appsettings.json`
- **CORS**: Configured for Vite development server

### Frontend Configuration
- **API Base URL**: Configure in `src/api/config.ts`
- **Environment**: Development settings in `vite.config.ts`

## 📊 Database Schema

### Models
- **User**: User authentication and profile information
- **Wrestler**: WWE wrestler information with images
- **Relationships**: Users can create and manage wrestlers

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:
- **Registration**: Users can create new accounts
- **Login**: Secure sign-in with JWT token generation
- **Protected Routes**: Certain features require authentication
- **Token Management**: Automatic token handling in API requests

## 📱 API Endpoints

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login

### Wrestlers
- `GET /api/wrestlers` - Get all wrestlers
- `POST /api/wrestlers` - Create new wrestler (authenticated)
- `GET /api/wrestlers/{id}` - Get wrestler by ID
- `DELETE /api/wrestlers/{id}` - Delete wrestler (authenticated)

### File Upload
- `POST /api/wrestlers/upload-image` - Upload wrestler images

## 🎨 UI Features

- **Modern Design**: Clean, professional WWE-themed interface
- **Event Gallery**: Beautiful showcase of WWE events
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Loading States**: Smooth user experience with loading indicators
- **Error Handling**: User-friendly error messages

## 🛠️ Development

### Available Scripts

**Frontend:**
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

**Backend:**
```bash
dotnet run                    # Start development server
dotnet ef migrations add Name # Create new migration
dotnet ef database update     # Apply migrations
```

## 🚀 Deployment

### Frontend Deployment
The frontend is built with Vite and can be deployed to:
- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**
- Any static hosting service

### Backend Deployment
The backend can be deployed to:
- **Azure App Service**
- **Heroku**
- **Railway**
- Any cloud provider supporting .NET

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Abdul Khaliq**
- GitHub: [@Abdulkhaliq-84](https://github.com/Abdulkhaliq-84)

## 🙏 Acknowledgments

- WWE for inspiration
- React and ASP.NET Core communities
- Tailwind CSS for the amazing styling framework
- All contributors and supporters

---

⭐ **If you found this project helpful, please give it a star!** ⭐
