# Social Media App

A full-stack social media application built with React, Node.js, and MongoDB.

## Project Structure

```text
social-media-app/
├── client/          # React frontend
├── server/          # Express backend
├── docs/            # Documentation
├── .env             # Environment variables
├── package.json     # Root package
└── README.md        # This file
```

## Getting Started

### Prerequisites

- Node.js (v14+)
- MongoDB
- npm or yarn

### Installation

1. **Clone and install dependencies:**

   ```bash
   cd social-media-app
   npm install
   cd client && npm install
   cd ../server && npm install
   ```

2. **Configure environment variables:**
   - Copy `.env.example` to `.env`
   - Update with your configuration

3. **Start the development servers:**

   **Frontend (Terminal 1):**

   ```bash
   cd client
   npm run dev
   ```

   **Backend (Terminal 2):**

   ```bash
   cd server
   npm run dev
   ```

## Features

- User Authentication (Login/Signup)
- Create, Read, Update, Delete Posts
- Like and Comment System
- User Profiles
- Follow/Unfollow Users
- Real-time Notifications

## Technologies

**Frontend:**

- React
- Vite
- Tailwind CSS
- Axios

**Backend:**

- Node.js
- Express
- MongoDB
- JWT Authentication

## API Documentation

See [docs/API.md](docs/API.md) for detailed API endpoints.

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

MIT
