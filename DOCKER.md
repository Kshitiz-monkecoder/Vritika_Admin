# Docker Setup for Vritika Admin

This document provides instructions for running the Vritika Admin application using Docker.

## Prerequisites

- Docker (version 20.10 or higher)
- Docker Compose (version 2.0 or higher)

## Quick Start

### Production Build

```bash
# Build and run the production container
docker-compose up -d vritika-admin

# View logs
docker-compose logs -f vritika-admin

# Stop the container
docker-compose down
```

### Development Mode

```bash
# Run the development container with hot-reload
docker-compose --profile dev up -d vritika-admin-dev

# View logs
docker-compose logs -f vritika-admin-dev

# Stop the container
docker-compose --profile dev down
```

## Environment Configuration

### Setup Environment Files

1. Copy the example environment file:
```bash
cp .env.example .env.production
```

2. Edit `.env.production` with your configuration:
```bash
NEXT_PUBLIC_API_BASE_URL=https://api.sparklingmindstechnologies.com/api/v1
NODE_ENV=production
PORT=3000
```

3. For development, edit `.env.local`:
```bash
NEXT_PUBLIC_API_BASE_URL=https://api.sparklingmindstechnologies.com/api/v1
NODE_ENV=development
```

## Docker Commands

### Build Only
```bash
# Build production image
docker build -t vritika-admin .

# Build development image
docker build -f Dockerfile.dev -t vritika-admin-dev .
```

### Run Standalone Container
```bash
# Run production container
docker run -p 3000:3000 --env-file .env.production vritika-admin

# Run development container with volume mounts
docker run -p 3000:3000 --env-file .env.local -v $(pwd):/app vritika-admin-dev
```

### Manage Containers
```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# Rebuild services
docker-compose up -d --build

# View running containers
docker-compose ps

# View logs
docker-compose logs -f

# Execute commands in running container
docker-compose exec vritika-admin sh
```

## File Structure

```
.
├── Dockerfile              # Production build
├── Dockerfile.dev          # Development build
├── docker-compose.yml      # Orchestration file
├── .dockerignore          # Files to exclude from Docker build
├── .env.example           # Example environment variables
├── .env.local             # Development environment (gitignored)
└── .env.production        # Production environment (gitignored)
```

## Multi-stage Build Explanation

The production Dockerfile uses a multi-stage build:

1. **deps**: Installs dependencies
2. **builder**: Builds the Next.js application
3. **runner**: Creates minimal production image

This approach reduces the final image size significantly.

## Ports

- **Production**: 3000
- **Development**: 3001

## Health Check

The production container includes a health check that pings the application every 30 seconds to ensure it's running properly.

## Security

- Runs as non-root user (nextjs:nodejs)
- Minimal alpine-based images
- Only production dependencies in final image

## Troubleshooting

### Container won't start
```bash
# Check logs
docker-compose logs vritika-admin

# Check container status
docker-compose ps
```

### Port already in use
```bash
# Change port in docker-compose.yml
ports:
  - "3001:3000"  # Use different host port
```

### Build failures
```bash
# Clean build with no cache
docker-compose build --no-cache

# Remove all containers and rebuild
docker-compose down
docker system prune -a
docker-compose up -d --build
```

### Permission issues
```bash
# Fix permissions on mounted volumes (development)
sudo chown -R $USER:$USER .
```

## Production Deployment

For production deployment, consider:

1. Use a reverse proxy (Nginx, Traefik)
2. Enable HTTPS/SSL certificates
3. Set up proper logging and monitoring
4. Use Docker secrets for sensitive data
5. Configure resource limits in docker-compose.yml

Example with resource limits:
```yaml
services:
  vritika-admin:
    deploy:
      resources:
        limits:
          cpus: '1'
          memory: 512M
        reservations:
          cpus: '0.5'
          memory: 256M
```

## CI/CD Integration

Example GitHub Actions workflow:

```yaml
name: Build and Push Docker Image
on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build Docker image
        run: docker build -t vritika-admin .
      - name: Push to registry
        run: docker push vritika-admin
```

## Support

For issues or questions, please refer to the main project documentation.
