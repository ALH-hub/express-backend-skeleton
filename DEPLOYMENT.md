# Deployment Guide

Instructions for deploying to production.

## Pre-Deployment Checklist

- Build passes: `npm run build`
- Environment variables configured for production
- Database migrations applied
- Security configuration reviewed
- Rate limiting tuned
- Monitoring configured

## Environment Setup

### Production Variables

Create `.env` for production:

```env
DATABASE_URL=postgresql://prod_user:password@db.prod:5432/prod_db
PORT=3000
NODE_ENV=production
APP_URL=https://api.yourdomain.com
CORS_ORIGINS=https://yourdomain.com
JWT_SECRET=secure-random-key-minimum-32-chars
JWT_EXPIRE=24h
```

### Security

- Change all default secrets
- Use strong random JWT_SECRET
- Enable HTTPS only
- Restrict CORS to specific domains
- Keep dependencies updated

## Build Process

```bash
# Install production dependencies
npm install --omit=dev

# Build TypeScript
npm run build

# Verify output
ls -la dist/
```

## Deployment Options

### Option 1: Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/

RUN npm install --omit=dev

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t backend-api:latest .
docker run -d -p 3000:3000 --env-file .env backend-api:latest
```

### Option 2: Node.js Server

```bash
# Clone repository
git clone <repo> backend-api
cd backend-api

# Install and build
npm install --omit=dev
npm run build

# Configure environment
cp .env.example .env
# Edit .env with production values

# Use PM2 to manage process
npm install -g pm2
pm2 start npm --name "api" -- start
pm2 save
pm2 startup
```

### Option 3: Cloud Platforms

**Heroku**

Create `Procfile`:

```
web: npm start
release: npm run prisma:migrate deploy
```

Deploy:

```bash
heroku login
heroku create your-app-name
heroku config:set NODE_ENV=production
git push heroku main
```

**AWS Lambda/Beanstalk**

Use platform-specific deployment tools.

## Reverse Proxy Configuration

### Nginx

```nginx
upstream node_app {
  server localhost:3000;
}

server {
  listen 443 ssl;
  server_name api.yourdomain.com;

  ssl_certificate /etc/letsencrypt/live/api.yourdomain.com/cert.pem;
  ssl_certificate_key /etc/letsencrypt/live/api.yourdomain.com/key.pem;

  location / {
    proxy_pass http://node_app;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }
}
```

### Apache

```apache
ProxyPreserveHost On
ProxyPass / http://localhost:3000/
ProxyPassReverse / http://localhost:3000/
```

## Database Setup

### PostgreSQL

```sql
CREATE DATABASE prod_db;
CREATE USER prod_user WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE prod_db TO prod_user;
```

### Apply Migrations

```bash
npm run prisma:deploy
```

## SSL/TLS Certificate

### Let's Encrypt

```bash
sudo certbot certonly --standalone -d api.yourdomain.com
```

Auto-renew:

```bash
sudo certbot renew --dry-run
```

## Monitoring and Logging

### Process Management

Use PM2 or similar to keep application running:

```bash
pm2 monit
pm2 logs
```

### Database Backups

```bash
pg_dump -U prod_user -h db.prod prod_db > backup.sql
```

Schedule regular backups via cron:

```
0 2 * * * pg_dump -U prod_user -h db.prod prod_db | gzip > /backups/db_$(date +%Y%m%d).sql.gz
```

## Performance Optimization

- Use connection pooling (PgBouncer)
- Add database indexes for frequent queries
- Implement caching layers
- Monitor response times
- Optimize slow queries

## Scaling

### Multiple Instances

Deploy multiple instances behind load balancer:

```
Load Balancer
  ↓
  ├→ Instance 1 (port 3001)
  ├→ Instance 2 (port 3002)
  └→ Instance 3 (port 3003)
  ↓
PostgreSQL
```

### Database Replication

Consider read replicas for high-read workloads.

## Error Handling

Production configuration hides stack traces:

```json
{
  "success": false,
  "message": "Internal server error"
}
```

Development includes stack traces for debugging.

## Rollback Procedure

If issues occur:

```bash
# Stop current instance
pm2 stop api

# Checkout previous version
git checkout <commit>

# Rebuild
npm run build

# Restart
pm2 start api
```

## Health Checks

Implement monitoring to check health endpoint:

```bash
curl -f http://localhost:3000/api/health || alert
```

## Deploy Automation

### GitHub Actions

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm install
      - run: npm run build
      - uses: appleboy/ssh-action@master
        with:
          host: prod.server.com
          key: ${{ secrets.DEPLOY_KEY }}
          script: |
            cd /var/www/api
            git pull
            npm install --omit=dev
            npm run build
            pm2 restart api
```

## Troubleshooting

### Connection Refused

- Verify PostgreSQL is running
- Check DATABASE_URL
- Verify database credentials

### Port Already in Use

```bash
lsof -i :3000
kill -9 <PID>
```

### Out of Memory

- Increase server RAM
- Check for memory leaks
- Monitor process memory

### High Response Time

- Profile database queries
- Check indexes
- Review slow query logs

## Support

For production issues, consult deployment documentation or contact DevOps team.
