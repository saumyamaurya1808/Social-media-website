# 🚀 Deployment Checklist

## Pre-Deployment Cleanup

- [ ] Remove `node_modules` from all directories
- [ ] Remove `client/dist` folder (will be regenerated)
- [ ] Remove `package-lock.json` files (optional, will be regenerated)
- [ ] Remove `.env` file (use `.env.example` as template)
- [ ] Verify `.gitignore` includes all necessary files
- [ ] Run cleanup: `chmod +x cleanup.sh && ./cleanup.sh`

## Environment Configuration

### Backend (.env or platform variables)
- [ ] `PORT=5000` (or your deployment port)
- [ ] `MONGODB_URI=` (your MongoDB connection string)
- [ ] `JWT_SECRET=` (strong random secret)
- [ ] `CORS_ORIGIN=` (your frontend URL)
- [ ] `DB_NAME=social-media-app`

### Frontend (client/.env)
- [ ] `VITE_API_URL=` (your backend API URL, e.g., https://api.example.com)

## Path Verification

### Root Level
```
✓ package.json          (root entry point)
✓ .env.example          (template for env vars)
✓ DEPLOYMENT.md         (deployment guide)
✓ DEPLOYMENT-CHECKLIST.md (this file)
✓ cleanup.sh            (cleanup script)
✓ .gitignore            (git configuration)
✓ client/               (React frontend)
✓ server/               (Express backend)
```

### Client Structure
```
✓ client/package.json
✓ client/vite.config.js
✓ client/src/
✓ client/index.html
```

### Server Structure
```
✓ server/package.json
✓ server/server.js
✓ server/.env.example
✓ server/src/
✓ server/routes/
```

## Build & Test

### Local Testing
```bash
# 1. Clean up
./cleanup.sh

# 2. Install dependencies
npm run install-all

# 3. Development test (both client and server)
npm run dev

# 4. Production build test
npm run client:build
npm run server:start
```

### Verify Endpoints
- [ ] Health check: `GET http://localhost:5000/api/health`
- [ ] Register: `POST http://localhost:5000/api/auth/register`
- [ ] Login: `POST http://localhost:5000/api/auth/login`
- [ ] Get all users: `GET http://localhost:5000/api/users`
- [ ] Get posts: `GET http://localhost:5000/api/posts`

## Deployment Platforms

### Render.com / Railway / Heroku
```
1. Push to Git repository
2. Connect GitHub repository
3. Set environment variables in platform dashboard
4. Set build command: npm run client:build
5. Set start command: npm start
6. Deploy
```

### Vercel (Frontend only) + Separate Backend
```
Frontend:
1. Deploy client to Vercel
2. Set VITE_API_URL to backend URL
3. Deploy

Backend:
1. Deploy server to Render/Railway/Heroku
2. Ensure CORS_ORIGIN points to Vercel frontend
```

### AWS / DigitalOcean (Self-hosted)
```
1. SSH into server
2. Clone repository
3. Install Node.js and npm
4. Install dependencies: npm run install-all
5. Set environment variables
6. Build: npm run client:build
7. Start: npm start
8. Use PM2/systemd to keep process running
```

## Post-Deployment Verification

- [ ] Frontend loads without errors
- [ ] Login/Register works
- [ ] Can follow/unfollow users
- [ ] Can create posts
- [ ] Can like/unlike posts
- [ ] Explore page shows creators
- [ ] Profile pages load correctly
- [ ] API endpoints return correct data

## Troubleshooting

### Common Issues

**CORS Error**
- Check `CORS_ORIGIN` environment variable
- Ensure frontend URL is whitelisted

**JWT Token Issues**
- Verify `JWT_SECRET` is set
- Check token format in requests

**Database Connection**
- Verify `MONGODB_URI` is correct
- Check MongoDB cluster allows connections from deployment IP

**API Not Found**
- Check routes are correctly imported in `server.js`
- Verify port is correct (`PORT=5000`)

## File Structure Summary

```
Social_app/
├── client/                  # React Frontend
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── .env               # Frontend env (VITE_API_URL)
├── server/                  # Express Backend
│   ├── src/
│   ├── routes/
│   ├── package.json
│   ├── server.js
│   └── .env.example        # Template for backend env
├── package.json             # Root package.json
├── .env.example            # Root env template
├── .gitignore              # Git ignore rules
├── DEPLOYMENT.md           # Deployment guide
├── DEPLOYMENT-CHECKLIST.md # This file
└── cleanup.sh              # Cleanup script
```

## Important Commands

```bash
# Install all dependencies
npm run install-all

# Development (both client and server)
npm run dev

# Build client for production
npm run client:build

# Start server (backend)
npm start

# Run only client
npm run client

# Run only server
npm run server

# Clean up unnecessary files
chmod +x cleanup.sh && ./cleanup.sh
```

## Additional Notes

- Keep `.env` files secure and never commit them
- Use environment variables for sensitive data
- Test deployment build locally before pushing to production
- Monitor server logs for errors
- Keep dependencies updated
- Use HTTPS in production
