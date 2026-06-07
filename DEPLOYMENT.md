# Social Media App - Deployment Guide

## Project Structure

```
Social_app/
├── client/              # React frontend
├── server/              # Express backend
├── package.json         # Root package.json
├── .env.example         # Environment variables template
└── .gitignore          # Git ignore file
```

## Setup & Installation

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Configure Environment Variables

#### Backend (.env in root or server folder)
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/database
JWT_SECRET=your_jwt_secret_key_here
CORS_ORIGIN=http://localhost:5173
DB_NAME=social-media-app
```

#### Frontend (client/.env)
```
VITE_API_URL=http://localhost:5000
```

## Development

```bash
npm run dev
```

This runs both client and server concurrently.

## Production Build

### Build Client
```bash
npm run client:build
```

This creates a production build in `client/dist/`

### Start Server
```bash
npm start
```

The backend will run on `http://localhost:5000`
The frontend build will be served from `client/dist/`

## Deployment Steps

1. **Install dependencies:**
   ```bash
   npm run install-all
   ```

2. **Build client:**
   ```bash
   npm run client:build
   ```

3. **Set environment variables** in your deployment platform (Vercel, Heroku, etc.)

4. **Start the server:**
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:userId` - Get user profile
- `PUT /api/users/:userId` - Update user profile
- `POST /api/users/:userId/follow` - Follow user
- `POST /api/users/:userId/unfollow` - Unfollow user
- `GET /api/users/:userId/followers` - Get user followers
- `GET /api/users/:userId/following` - Get user following

### Posts
- `GET /api/posts` - Get all posts
- `GET /api/posts/:postId` - Get post by ID
- `GET /api/posts/user/:userId` - Get posts by user
- `POST /api/posts` - Create post
- `PUT /api/posts/:postId` - Update post
- `DELETE /api/posts/:postId` - Delete post
- `PUT /api/posts/:postId/like` - Like post
- `PUT /api/posts/:postId/unlike` - Unlike post
- `POST /api/posts/:postId/comments` - Add comment
- `DELETE /api/posts/:postId/comments/:commentId` - Delete comment

## Important Notes

- `.env` files should NOT be committed to version control
- `node_modules/` should NOT be committed
- `client/dist/` is generated during build and should NOT be committed
- Use `.env.example` as a template for environment variables
