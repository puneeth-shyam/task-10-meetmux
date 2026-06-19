# Advanced CRUD Application with Dashboard Analytics

## Project Overview
This is a full-stack, production-quality CRUD application built with React, Node.js, Express, and MySQL. It features a modern, responsive, glassmorphism UI with real-time dashboard analytics, search, filtering, and pagination.

## Features Implemented
- **Dashboard Analytics**: Visualizations using Chart.js (Pie, Doughnut, Bar charts) showing record distributions and trends.
- **Advanced CRUD Operations**: Create, Read, Update, and Delete records with robust validation.
- **Search & Filter**: Real-time searching by name/ID and filtering by status/category.
- **Pagination**: Server-side pagination for optimized performance.
- **Responsive Design**: fully functional across Desktop, Tablet, and Mobile.
- **State Management**: Centralized using React Context API.
- **Modern UI**: Custom CSS3 glassmorphism styling without Tailwind.

## Folder Structure
```text
project-root/
├── frontend/             # React+Vite frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── context/      # React Context API
│   │   ├── pages/        # Dashboard, Records, NotFound
│   │   ├── services/     # Axios API service
│   │   ├── App.jsx       # App Routing
│   │   └── main.jsx      # React entry point
│   └── package.json
├── backend/              # Node/Express backend
│   ├── config/           # Database config
│   ├── controllers/      # API logic
│   ├── middleware/       # Express-validator
│   ├── routes/           # Express routers
│   ├── app.js            # Express app
│   └── server.js         # Entry point
└── database/             # MySQL schema and seed scripts
```

## Database Schema
The database consists of three main tables:
1. `users`: Stores user info.
2. `categories`: Stores record categories.
3. `records`: The main table storing records, linked via foreign key to `categories`.

## API Documentation
- `GET /api/records` - Fetch records (supports `page`, `limit`, `search`, `status`, `category`)
- `GET /api/records/:id` - Fetch single record
- `POST /api/records` - Create new record
- `PUT /api/records/:id` - Update existing record
- `DELETE /api/records/:id` - Delete record
- `GET /api/dashboard/analytics` - Fetch statistics for charts

## Installation Steps

### Prerequisites
- Node.js (v18+)
- MySQL Server

### 1. Database Setup
1. Create a database named `advanced_crud`.
2. Run `database/schema.sql` to create tables.
3. Run `database/seed.sql` to insert dummy data.

### 2. Backend
```bash
cd backend
npm install
# Set up .env file with your DB credentials (see .env.example)
npm run dev
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

## Screenshots
*(Placeholders for screenshots)*
- `screenshots/dashboard.png`
- `screenshots/records.png`
- `screenshots/mobile-view.png`
