# Krishna Chivte - Portfolio Website

A world-class, production-quality portfolio website showcasing full-stack engineering expertise with modern UI/UX and robust backend architecture.

## 🚀 Tech Stack

### Frontend

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: ShadCN UI
- **Animations**: Framer Motion
- **Icons**: Lucide React

### Backend

- **Framework**: NestJS
- **Language**: TypeScript
- **Validation**: class-validator
- **Documentation**: Swagger/OpenAPI
- **Email**: Nodemailer

## 📁 Project Structure

```
portfolio/
├── frontend/          # Next.js application
│   ├── app/          # App Router pages
│   ├── components/   # React components
│   ├── lib/          # Utilities
│   └── types/        # TypeScript types
│
└── backend/          # NestJS application
    └── src/
        ├── modules/  # Feature modules
        ├── common/   # Shared code
        └── config/   # Configuration
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 16+ (recommended: Node.js 18+)
- npm or yarn

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend Setup

```bash
cd backend
npm install

# Configure environment variables
cp .env .env.local
# Edit .env.local with your email credentials

npm run start:dev
```

The backend will be available at `http://localhost:3001`
API documentation: `http://localhost:3001/api`

## 📧 Email Configuration

To enable contact form email functionality:

1. Update `backend/.env` with your email credentials:

   ```
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   EMAIL_TO=chivtekrishna.4727@gmail.com
   ```

2. For Gmail, you'll need to create an [App Password](https://support.google.com/accounts/answer/185833)

## 🎨 Features

### Frontend

- ✨ Modern dark mode design with glassmorphism effects
- 🎭 Smooth animations and micro-interactions
- 📱 Fully responsive (mobile → desktop)
- 🔍 SEO optimized with metadata and Open Graph tags
- ⚡ Performance optimized with lazy loading
- 🎯 Accessibility focused

### Backend

- 🔒 Input validation with DTOs
- 📚 Swagger API documentation
- 🛡️ CORS configuration
- 📧 Email integration for contact form
- 🎯 Clean architecture (modules/controllers/services)
- ⚠️ Global exception handling

## 📄 API Endpoints

- `GET /api/projects` - Get all projects
- `GET /api/experience` - Get work experience
- `POST /api/contact` - Send contact form message

## 🚀 Deployment

### Frontend (Vercel)

```bash
cd frontend
npm run build
# Deploy to Vercel
```

### Backend

```bash
cd backend
npm run build
npm run start:prod
```

## 📝 License

© 2026 Krishna Chivte. All rights reserved.

## 👤 Contact

- **Email**: chivtekrishna.4727@gmail.com
- **LinkedIn**: [Krishna Chivte](https://www.linkedin.com/in/krishna-chivte-2708b816a/)
- **Location**: Adilabad, India
