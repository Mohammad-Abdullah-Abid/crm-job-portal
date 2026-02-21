# Deployment Guide

This guide provides step-by-step instructions for deploying the CRM application to production.

## Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account or MongoDB instance
- Domain name (optional but recommended)
- SSL certificate (for HTTPS)

## Deployment Options

### Option 1: Vercel (Frontend) + Railway/Render (Backend)

#### Backend Deployment (Railway/Render)

1. **Create account** on [Railway](https://railway.app) or [Render](https://render.com)

2. **Connect your repository**

3. **Set environment variables**:
   ```
   NODE_ENV=production
   PORT=5000
   MONGO_URI=your-mongodb-connection-string
   JWT_SECRET=your-production-secret
   JWT_REFRESH_SECRET=your-production-refresh-secret
   JWT_EXPIRE=15m
   JWT_REFRESH_EXPIRE=7d
   ```

4. **Deploy** - The platform will automatically detect Node.js and deploy

5. **Note your backend URL** (e.g., `https://crm-api.railway.app`)

#### Frontend Deployment (Vercel)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Navigate to client directory**:
   ```bash
   cd client
   ```

3. **Create `.env.production`**:
   ```env
   VITE_API_URL=https://your-backend-url.com/api
   ```

4. **Build and deploy**:
   ```bash
   npm run build
   vercel --prod
   ```

5. **Configure environment variables** in Vercel dashboard:
   - `VITE_API_URL`: Your backend API URL

### Option 2: AWS (EC2 + S3)

#### Backend on EC2

1. **Launch EC2 instance** (Ubuntu 20.04 LTS)

2. **SSH into instance**:
   ```bash
   ssh -i your-key.pem ubuntu@your-ec2-ip
   ```

3. **Install Node.js**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

4. **Install PM2**:
   ```bash
   sudo npm install -g pm2
   ```

5. **Clone repository**:
   ```bash
   git clone your-repo-url
   cd CRM/server
   ```

6. **Install dependencies**:
   ```bash
   npm install
   ```

7. **Create `.env` file**:
   ```bash
   nano .env
   # Add your environment variables
   ```

8. **Start with PM2**:
   ```bash
   pm2 start server.js --name crm-api
   pm2 save
   pm2 startup
   ```

9. **Configure Nginx** (reverse proxy):
   ```bash
   sudo apt install nginx
   sudo nano /etc/nginx/sites-available/crm-api
   ```

   Add configuration:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   Enable site:
   ```bash
   sudo ln -s /etc/nginx/sites-available/crm-api /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

10. **Setup SSL with Let's Encrypt**:
    ```bash
    sudo apt install certbot python3-certbot-nginx
    sudo certbot --nginx -d your-domain.com
    ```

#### Frontend on S3 + CloudFront

1. **Build frontend**:
   ```bash
   cd client
   npm run build
   ```

2. **Create S3 bucket**:
   - Name: `crm-frontend`
   - Enable static website hosting
   - Set index document: `index.html`
   - Set error document: `index.html`

3. **Upload build files**:
   ```bash
   aws s3 sync dist/ s3://crm-frontend --delete
   ```

4. **Create CloudFront distribution**:
   - Origin: S3 bucket
   - Default root object: `index.html`
   - Error pages: 404 → `/index.html` (200)

5. **Update API URL** in build:
   - Set `VITE_API_URL` before building

### Option 3: Docker Deployment

#### Create Dockerfile for Backend

```dockerfile
# server/Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
```

#### Create Dockerfile for Frontend

```dockerfile
# client/Dockerfile
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Create docker-compose.yml

```yaml
version: '3.8'

services:
  backend:
    build: ./server
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - MONGO_URI=${MONGO_URI}
      - JWT_SECRET=${JWT_SECRET}
      - JWT_REFRESH_SECRET=${JWT_REFRESH_SECRET}
    restart: unless-stopped

  frontend:
    build: ./client
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: unless-stopped
```

#### Deploy with Docker

```bash
docker-compose up -d
```

## Environment Variables Checklist

### Backend (.env)
- [ ] `NODE_ENV=production`
- [ ] `PORT=5000`
- [ ] `MONGO_URI` (MongoDB connection string)
- [ ] `JWT_SECRET` (Strong random string)
- [ ] `JWT_REFRESH_SECRET` (Strong random string)
- [ ] `JWT_EXPIRE=15m`
- [ ] `JWT_REFRESH_EXPIRE=7d`

### Frontend (.env.production)
- [ ] `VITE_API_URL` (Backend API URL)

## Post-Deployment Checklist

- [ ] Test all API endpoints
- [ ] Verify authentication flow
- [ ] Test CRUD operations
- [ ] Check mobile responsiveness
- [ ] Verify SSL certificate
- [ ] Test error handling
- [ ] Monitor server logs
- [ ] Set up monitoring (e.g., Sentry)
- [ ] Configure backups
- [ ] Set up CI/CD pipeline

## Monitoring & Maintenance

### Health Checks

Monitor the health endpoint:
```bash
curl https://your-api-domain.com/api/health
```

### Logs

View application logs:
```bash
# PM2
pm2 logs crm-api

# Docker
docker-compose logs -f backend
```

### Updates

1. Pull latest changes
2. Install dependencies
3. Rebuild/restart application
4. Test thoroughly

## Security Best Practices

1. **Use strong secrets**: Generate random strings for JWT secrets
2. **Enable HTTPS**: Always use SSL/TLS in production
3. **Set secure headers**: Use helmet.js middleware
4. **Rate limiting**: Implement rate limiting for API endpoints
5. **Input validation**: Validate all user inputs
6. **Regular updates**: Keep dependencies updated
7. **Database security**: Use MongoDB Atlas network access rules
8. **Environment variables**: Never commit secrets to version control

## Troubleshooting

### Backend not starting
- Check environment variables
- Verify MongoDB connection
- Check port availability
- Review application logs

### Frontend API errors
- Verify API URL is correct
- Check CORS configuration
- Ensure backend is running
- Check network connectivity

### Database connection issues
- Verify MongoDB URI
- Check IP whitelist
- Verify credentials
- Test connection string

---

For more help, refer to the main README.md or open an issue.


