# Scalable Backend System

A production-ready, scalable backend system built with Docker, NGINX, Node.js (TypeScript), and PostgreSQL.

## Architecture

- **NGINX**: Reverse proxy and load balancer
- **Node.js + TypeScript**: RESTful API server
- **PostgreSQL**: Relational database
- **Docker**: Containerization for easy deployment and scaling

## Features

- ✅ Containerized with Docker
- ✅ NGINX reverse proxy with load balancing support
- ✅ TypeScript for type safety
- ✅ PostgreSQL database with connection pooling
- ✅ Health check endpoints
- ✅ Graceful shutdown handling
- ✅ Environment-based configuration
- ✅ Production-ready Docker setup

## Prerequisites

- Docker and Docker Compose installed
- Node.js 20+ (for local development)
- npm or yarn

## Quick Start

### Using Docker Compose (Recommended)

1. **Clone the repository and navigate to the project directory**

2. **Create environment file:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration if needed.

3. **Start all services:**
   ```bash
   docker-compose up -d
   ```

4. **Check service status:**
   ```bash
   docker-compose ps
   ```

5. **View logs:**
   ```bash
   docker-compose logs -f
   ```

### Access Points

- **API via NGINX**: http://localhost (port 80)
- **API Direct**: http://localhost:3000
- **PostgreSQL**: localhost:5432
- **Health Check**: http://localhost/health

## Development

### Local Development (without Docker)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start PostgreSQL** (using Docker or local installation):
   ```bash
   docker-compose up -d postgres
   ```

3. **Create `.env` file** from `.env.example`

4. **Run in development mode:**
   ```bash
   npm run dev
   ```

### Build and Run

```bash
# Build TypeScript
npm run build

# Start production server
npm start
```

## Project Structure

```
.
├── src/
│   ├── config/
│   │   └── database.ts      # PostgreSQL connection pool
│   ├── routes/
│   │   └── health.ts        # Health check endpoints
│   └── index.ts             # Main application entry
├── docker/
│   ├── nginx/
│   │   └── nginx.conf       # NGINX configuration
│   └── postgres/
│       └── init.sql         # Database initialization
├── Dockerfile               # Node.js application container
├── docker-compose.yml       # Multi-container orchestration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

## API Endpoints

### Health Checks

- `GET /health` - Full health check (includes database)
- `GET /health/ready` - Readiness probe
- `GET /health/live` - Liveness probe

### Root

- `GET /` - API information

## Scaling

### Horizontal Scaling

To scale the Node.js application:

```bash
docker-compose up -d --scale node-app=3
```

Update `docker/nginx/nginx.conf` to include additional backend instances:

```nginx
upstream backend {
    least_conn;
    server node-app:3000;
    server node-app_2:3000;
    server node-app_3:3000;
}
```

### Database Scaling

For production, consider:
- PostgreSQL read replicas
- Connection pooling (PgBouncer)
- Database clustering

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Node environment | `development` |
| `PORT` | Application port | `3000` |
| `DB_HOST` | Database host | `localhost` |
| `DB_PORT` | Database port | `5432` |
| `DB_NAME` | Database name | `postgres` |
| `DB_USER` | Database user | `postgres` |
| `DB_PASSWORD` | Database password | `postgres` |
| `NGINX_PORT` | NGINX port | `80` |

## Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f [service-name]

# Rebuild containers
docker-compose up -d --build

# Remove volumes (⚠️ deletes database data)
docker-compose down -v
```

## Production Considerations

1. **Security:**
   - Change default database passwords
   - Use secrets management (Docker secrets, AWS Secrets Manager, etc.)
   - Enable HTTPS with SSL certificates
   - Configure firewall rules

2. **Performance:**
   - Enable PostgreSQL query caching
   - Configure NGINX caching
   - Use CDN for static assets
   - Implement rate limiting

3. **Monitoring:**
   - Add logging aggregation (ELK, Loki, etc.)
   - Set up APM (Application Performance Monitoring)
   - Configure alerts
   - Monitor database performance

4. **Backup:**
   - Regular database backups
   - Volume snapshots
   - Disaster recovery plan

## License

ISC

