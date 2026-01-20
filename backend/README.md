# Portfolio Backend

NestJS backend API for portfolio website.

## Development

```bash
npm install
npm run start:dev
```

## Build

```bash
npm run build
npm run start:prod
```

## API Documentation

Swagger documentation available at: `http://localhost:3001/api`

## Environment Variables

Configure `.env` file with your email credentials:

```
PORT=3001
EMAIL_HOST=smtp.gmail.com
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_TO=chivtekrishna.4727@gmail.com
```

## API Endpoints

- `GET /api/projects` - Get all projects
- `GET /api/experience` - Get work experience
- `POST /api/contact` - Send contact message
