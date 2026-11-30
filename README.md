# AVÉRO Product Manager

A full-stack product management application built with React, TypeScript, Express, and PostgreSQL. Designed to manage product records through a clean interface backed by a RESTful API.

**Live Demo:** https://avero-product-manager-r6j5.vercel.app

**Backend API:** https://avero-product-manager.vercel.app

**GitHub Repository:** https://github.com/Melvin-12143031/avero-product-manager

---

## Application Preview

![AVÉRO Product Manager](./frontend/public/screenshot.jpg)

---

## Features

- **Product Listing** – Retrieve and display products from the database.
- **Create Products** – Add new products with validated input.
- **Update Products** – Modify existing product information.
- **Delete Products** – Remove products with a confirmation dialog.
- **Input Validation** – Validate product data using Zod.
- **Error Handling** – Centralized backend error-handling middleware.
- **RESTful API** – Organized API endpoints following REST conventions.
- **Database Integration** – Persistent PostgreSQL storage.
- **Responsive Interface** – Clean product management interface.

## Technology Stack

### Frontend

- React 19
- TypeScript
- Vite
- CSS
- Tabler Icons

### Backend

- Node.js
- Express 5
- TypeScript
- PostgreSQL
- node-postgres (`pg`)
- Zod

### Testing

- Vitest
- Supertest

### Deployment and Services

- GitHub – Source code management
- Vercel – Frontend and backend deployment
- Neon – PostgreSQL database hosting

## Project Structure

```text
avero-product-manager/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── tests/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── public/
│   │   └── screenshot.jpg
│   ├── src/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── .env.example
├── .gitignore
└── README.md
```

## Architecture

The application follows a separated frontend and backend architecture.

### Frontend

- Responsible for the user interface and user interactions.
- Communicates with the backend through HTTP requests.
- Uses a centralized product service to manage API communication.

### Backend

- Exposes RESTful API endpoints.
- Uses controllers to handle incoming requests.
- Uses services to manage database operations.
- Uses Zod for request validation.
- Uses centralized error middleware for consistent error handling.

### Database

- PostgreSQL stores product records.
- Database access is handled through the `pg` connection pool.

## API Endpoints

Base path: `/api/products`

| Method | Endpoint            | Description              |
| ------ | ------------------- | ------------------------ |
| GET    | `/api/products`     | Retrieve all products    |
| GET    | `/api/products/:id` | Retrieve a product by ID |
| POST   | `/api/products`     | Create a product         |
| PATCH  | `/api/products/:id` | Update a product         |
| DELETE | `/api/products/:id` | Delete a product         |

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL database
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Melvin-12143031/avero-product-manager.git
cd avero-product-manager
```

### 2. Configure environment variables

Create a `.env` file in the project root.

```env
DATABASE_URL=your_neon_database_connection_string
TEST_DATABASE_URL=your_test_database_connection_string
CLIENT_URL=http://localhost:5173
```

Replace the example values with your actual database connection strings.

Never commit your `.env` file or expose database credentials.

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Start the backend

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

### 5. Install frontend dependencies

Open another terminal from the project root:

```bash
cd frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

The frontend runs on:

`http://localhost:5173`

The Vite development proxy forwards `/api` requests to the local backend.

## Running Tests

From the backend directory:

```bash
npm test
```

## Production Deployment

The frontend and backend are deployed separately using Vercel.

### Frontend

| Setting          | Value           |
| ---------------- | --------------- |
| Framework        | Vite            |
| Root Directory   | `frontend`      |
| Build Command    | `npm run build` |
| Output Directory | `dist`          |

Environment variable:

```env
VITE_API_BASE_URL=https://your-backend-domain.vercel.app
```

### Backend

| Setting        | Value     |
| -------------- | --------- |
| Root Directory | `backend` |
| Runtime        | Express   |

Environment variables:

```env
DATABASE_URL=your_neon_database_connection_string
CLIENT_URL=https://your-frontend-domain.vercel.app
```

The backend uses CORS to allow requests from the deployed frontend origin.

The production database is hosted on Neon PostgreSQL.

## Project Status

**Completed and deployed.**

The application has been tested in production, including:

- Product creation
- Product updates
- Product deletion
- Data retrieval
- Database persistence

## Author

**Melvin**

Full-stack development project focused on modern JavaScript, TypeScript, RESTful API development, database integration, and application deployment.
