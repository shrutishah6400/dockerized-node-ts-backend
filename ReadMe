# Node TypeScript Boilerplate

A production-ready Node.js boilerplate with TypeScript, Express, PostgreSQL, and Docker support.

## 🚀 Features

- **TypeScript** - Type-safe development
- **Express.js** - Fast, minimalist web framework
- **PostgreSQL** - Robust relational database
- **Docker & Docker Compose** - Containerized development and deployment
- **Nodemon** - Hot-reloading for development
- **ESM Modules** - Modern JavaScript module system
- **Environment Variables** - Configuration management with dotenv

## 📋 Prerequisites

- Node.js 21.7.3
- Docker & Docker Compose
- npm or yarn

## 🛠️ Installation

### Using Docker (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd Node-Typescript-BoilerPlate-master
```

2. Create a `.env` file in the root directory:
```env
PORT=3003
DB_HOST=postgres_db
DB_PORT=5432
DB_USER=test
DB_PASSWORD=test
DB_NAME=test
NODE_ENV=development
```

3. Start the application with Docker Compose:
```bash
docker-compose up --build
```

The application will be available at `http://localhost:3003`

### Local Development (Without Docker)

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file with your local database configuration:
```env
PORT=3003
DB_HOST=localhost
DB_PORT=5432
DB_USER=test
DB_PASSWORD=test
DB_NAME=test
NODE_ENV=development
```

3. Make sure PostgreSQL is running locally

4. Start the development server:
```bash
npm run dev
```

## 📦 Available Scripts

- `npm run dev` - Start development server with hot-reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Run production build
- `docker-compose up` - Start all services with Docker
- `docker-compose down` - Stop all services

## 🐳 Docker Services

### Application Service (app)
- **Container Name**: `nodejs_app`
- **Port**: 3003
- **Hot-reload**: Enabled via volume mounting

### PostgreSQL Service (postgres)
- **Container Name**: `postgres_db`
- **Port**: 5432
- **Image**: postgres:17-alpine
- **Persistent Storage**: Named volume `postgres_data`

## 📁 Project Structure

```
Node-Typescript-BoilerPlate-master/
├── src/                    # Source files
│   └── index.ts           # Application entry point
├── dist/                  # Compiled JavaScript (generated)
├── node_modules/          # Dependencies
├── Dockerfile             # Docker configuration
├── docker-compose.yml     # Docker Compose configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Project dependencies and scripts
├── .env                   # Environment variables (create this)
├── .dockerignore          # Docker ignore file
└── ReadMe.md             # This file
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Application port | 3003 |
| DB_HOST | Database host | postgres_db |
| DB_PORT | Database port | 5432 |
| DB_USER | Database user | postgres |
| DB_PASSWORD | Database password | postgres |
| DB_NAME | Database name | test |
| NODE_ENV | Environment | development |

### TypeScript Configuration

Edit `tsconfig.json` to customize TypeScript compiler options.

## 🚦 Health Checks

The PostgreSQL service includes health checks to ensure the database is ready before starting the application:
- Interval: 10 seconds
- Timeout: 5 seconds
- Retries: 5

## 📝 Development Workflow

1. Make changes to files in `src/`
2. Nodemon automatically restarts the server
3. Changes are reflected immediately
4. Database data persists in Docker volume

## 🛑 Stopping the Application

```bash
# Stop containers but keep data
docker-compose down

# Stop containers and remove volumes (deletes database data)
docker-compose down -v
```

## 🐛 Troubleshooting

### Port already in use
If port 3003 or 5432 is already in use, change the port mapping in `docker-compose.yml`:
```yaml
ports:
  - "3004:3003"  # Change host port
```

### Database connection issues
- Ensure PostgreSQL container is healthy: `docker-compose ps`
- Check logs: `docker-compose logs postgres`

### Node modules issues
```bash
# Rebuild containers
docker-compose up --build

# Remove volumes and rebuild
docker-compose down -v
docker-compose up --build
```

## 📄 License

MIT

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.