# Real-Time Polling Application Backend

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.io-black?style=for-the-badge&logo=socket.io&badgeColor=010101)

![NPM](https://img.shields.io/badge/NPM-%23000000.svg?style=for-the-badge&logo=npm&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![VS Code](https://img.shields.io/badge/VS%20Code-007ACC?style=for-the-badge&logo=visual-studio-code&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)

</div>

A high-performance, scalable Node.js backend service for real-time polling applications. Built with enterprise-grade architecture, comprehensive error handling, and production-ready features including WebSocket integration, database optimization, and security best practices.

## 📋 Table of Contents

- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [API Documentation](#-api-documentation)
- [WebSocket Events](#-websocket-events)
- [Database Schema](#-database-schema)
- [Development](#-development)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Monitoring](#-monitoring)
- [Security](#-security)
- [Performance](#-performance)
- [Contributing](#-contributing)
- [License](#-license)

## 🚀 Features

### Core Functionality
- **Real-time Polling**: WebSocket-powered instant vote updates and live results
- **User Management**: Secure user registration with bcrypt password hashing
- **Poll Creation**: Dynamic poll creation with multiple options and publishing controls
- **Voting System**: One-vote-per-user enforcement with duplicate prevention
- **Live Analytics**: Real-time vote counting and result visualization

### Enterprise Features
- **High Availability**: Graceful shutdown handling and connection pooling
- **Scalability**: Horizontal scaling support with stateless architecture
- **Security**: Input validation, SQL injection protection, and CORS configuration
- **Monitoring**: Comprehensive logging, health checks, and error tracking
- **Performance**: Optimized database queries and efficient WebSocket management

### Production Ready
- **Type Safety**: Full TypeScript support with Prisma ORM
- **Error Handling**: Comprehensive error middleware with proper HTTP status codes
- **Validation**: Request validation with express-validator
- **Documentation**: Auto-generated API documentation and examples
- **CI/CD Ready**: Deployment configurations and automation

## 🏗 Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Client Apps   │    │   Load Balancer │    │   API Gateway   │
│                 │    │                 │    │                 │
│ • Web Frontend  │◄──►│ • nginx/HAProxy │◄──►│ • Rate Limiting │
│ • Mobile Apps   │    │ • SSL/TLS       │    │ • Authentication│
│ • Desktop Apps  │    │ • Health Checks │    │ • Request Logging│
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Application Layer                            │
├─────────────────┬─────────────────┬─────────────────────────────┤
│   REST API      │   WebSocket     │      Business Logic         │
│                 │                 │                             │
│ • User Routes   │ • Real-time     │ • Poll Management           │
│ • Poll Routes   │   Updates       │ • Vote Processing           │
│ • Vote Routes   │ • Room Mgmt     │ • Data Validation           │
│ • Health Check  │ • Event Handling│ • Error Handling            │
└─────────────────┴─────────────────┴─────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Data Layer                                 │
├─────────────────┬─────────────────┬─────────────────────────────┤
│   Prisma ORM    │   PostgreSQL    │      Caching Layer          │
│                 │                 │                             │
│ • Type Safety   │ • ACID Compliant│ • Redis (Optional)          │
│ • Query Builder │ • JSON Support  │ • Session Storage           │
│ • Migrations    │ • Full Text     │ • Rate Limiting             │
│ • Connection    │   Search        │ • Result Caching            │
│   Pooling       │ • Replication   │                             │
└─────────────────┴─────────────────┴─────────────────────────────┘
```

## 🛠 Tech Stack

### Backend Framework
- **Node.js 18+** - Runtime environment with ES modules support
- **Express.js 4.18+** - Minimalist web framework with middleware ecosystem
- **TypeScript** - Type-safe development with enhanced IDE support

### Database & ORM
- **PostgreSQL 12+** - ACID-compliant relational database
- **Prisma 5.7+** - Next-generation ORM with type safety and migrations
- **Connection Pooling** - Optimized database connections for high concurrency

### Real-time Communication
- **Socket.IO 4.7+** - WebSocket library with fallback support
- **Room Management** - Efficient client grouping and message broadcasting
- **Event-driven Architecture** - Scalable real-time event handling

### Security & Validation
- **bcryptjs** - Industry-standard password hashing
- **express-validator** - Request validation and sanitization
- **CORS** - Cross-origin resource sharing configuration
- **Helmet** - Security headers and protection middleware

### Development & Deployment
- **Nodemon** - Development server with hot reloading
- **PM2** - Production process manager with clustering
- **Winston** - Structured logging with multiple transports

## 📋 Prerequisites

### System Requirements
- **Node.js**: v18.0.0 or higher (LTS recommended)
- **PostgreSQL**: v12.0 or higher
- **npm**: v8.0.0 or higher (or yarn v1.22+)
- **Memory**: Minimum 512MB RAM (2GB+ recommended for production)
- **Storage**: 1GB free space for dependencies and logs

### Development Tools
- **Git**: Version control system
- **Postman/Insomnia**: API testing client
- **VS Code**: Recommended IDE with extensions

### Production Environment
- **Linux**: Ubuntu 20.04+ or CentOS 8+ (recommended)
- **Reverse Proxy**: nginx 1.18+ or Apache 2.4+
- **Process Manager**: PM2 or systemd
- **SSL Certificate**: Let's Encrypt or commercial certificate

## 🚀 Installation

### 1. Clone Repository

```bash
# Clone the repository
git clone https://github.com/your-org/realtime-polling-backend.git
cd realtime-polling-backend

# Verify Node.js version
node --version  # Should be 18.0.0+
npm --version   # Should be 8.0.0+
```

### 2. Install Dependencies

```bash
# Install production dependencies
npm ci --only=production

# Install all dependencies (including dev)
npm install

# Verify installation
npm list --depth=0
```

### 3. Environment Configuration

Create environment files for different stages:

```bash
# Copy environment template
cp .env.example .env

# For production
cp .env.example .env.production

# For staging
cp .env.example .env.staging
```

### 4. Database Setup

```bash
# Install PostgreSQL (Ubuntu/Debian)
sudo apt update
sudo apt install postgresql postgresql-contrib

# Create database and user
sudo -u postgres psql
CREATE DATABASE polling_db;
CREATE USER polling_user WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE polling_db TO polling_user;
\q

# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Seed initial data (optional)
npm run db:seed
```

### 5. Start Development Server

```bash
# Start with auto-reload
npm run dev

# Start in production mode
npm start

# Start with PM2 (production)
npm run start:pm2
```

## ⚙️ Configuration

### Environment Variables

```env
# ===========================================
# SERVER CONFIGURATION
# ===========================================
NODE_ENV=development
PORT=3000
HOST=0.0.0.0
CLIENT_URL=http://localhost:3000

# ===========================================
# DATABASE CONFIGURATION
# ===========================================
DATABASE_URL="postgresql://username:password@localhost:5432/polling_db?schema=public"
DATABASE_POOL_SIZE=10
DATABASE_TIMEOUT=30000

# ===========================================
# SECURITY CONFIGURATION
# ===========================================
JWT_SECRET="your-super-secret-jwt-key-min-32-chars"
JWT_EXPIRES_IN=7d
BCRYPT_ROUNDS=12
CORS_ORIGIN=http://localhost:3000

# ===========================================
# WEBSOCKET CONFIGURATION
# ===========================================
SOCKET_PING_TIMEOUT=60000
SOCKET_PING_INTERVAL=25000
SOCKET_MAX_CONNECTIONS=1000

# ===========================================
# LOGGING CONFIGURATION
# ===========================================
LOG_LEVEL=info
LOG_FILE=logs/app.log
LOG_MAX_SIZE=10m
LOG_MAX_FILES=5

# ===========================================
# RATE LIMITING
# ===========================================
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# ===========================================
# REDIS (Optional)
# ===========================================
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=
REDIS_DB=0

# ===========================================
# MONITORING
# ===========================================
ENABLE_METRICS=true
METRICS_PORT=9090
HEALTH_CHECK_INTERVAL=30000
```

### Database Configuration

```typescript
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
  previewFeatures = ["connectionLimit"]
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
  relationMode = "prisma"
}
```

### Production Configuration

```bash
# PM2 Ecosystem File
# ecosystem.config.js
module.exports = {
  apps: [{
    name: 'polling-backend',
    script: 'src/index.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true
  }]
};
```

## 📊 API Documentation

### Base URL
```
Production: https://api.polling-app.com/v1
Development: http://localhost:3000
```

### Authentication
Currently using simple user ID validation. JWT authentication can be implemented for enhanced security.

### Response Format
All API responses follow a consistent format:

```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Error Format
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [ ... ]
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Rate Limiting
- **Default**: 100 requests per 15 minutes per IP
- **Voting**: 10 votes per minute per user
- **Headers**: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`

## 👥 User Management

### Create User
```http
POST /users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  },
  "message": "User created successfully"
}
```

### Get User
```http
GET /users/{id}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "polls": [
        {
          "id": 1,
          "question": "What is your favorite language?",
          "isPublished": true,
          "createdAt": "2024-01-15T10:30:00.000Z",
          "_count": { "votes": 25 }
        }
      ]
    }
  }
}
```

## 📊 Poll Management

### Create Poll
```http
POST /polls
Content-Type: application/json

{
  "question": "What is your favorite programming language?",
  "userId": 1,
  "options": ["JavaScript", "Python", "Java", "Go", "Rust"],
  "isPublished": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "poll": {
      "id": 1,
      "question": "What is your favorite programming language?",
      "isPublished": true,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "options": [
        { "id": 1, "text": "JavaScript" },
        { "id": 2, "text": "Python" },
        { "id": 3, "text": "Java" },
        { "id": 4, "text": "Go" },
        { "id": 5, "text": "Rust" }
      ]
    }
  },
  "message": "Poll created successfully"
}
```

### Get Poll with Results
```http
GET /polls/{id}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "poll": {
      "id": 1,
      "question": "What is your favorite programming language?",
      "isPublished": true,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "user": {
        "id": 1,
        "name": "John Doe"
      },
      "totalVotes": 150,
      "options": [
        {
          "id": 1,
          "text": "JavaScript",
          "voteCount": 45,
          "percentage": 30.0
        },
        {
          "id": 2,
          "text": "Python",
          "voteCount": 60,
          "percentage": 40.0
        },
        {
          "id": 3,
          "text": "Java",
          "voteCount": 25,
          "percentage": 16.7
        },
        {
          "id": 4,
          "text": "Go",
          "voteCount": 15,
          "percentage": 10.0
        },
        {
          "id": 5,
          "text": "Rust",
          "voteCount": 5,
          "percentage": 3.3
        }
      ]
    }
  }
}
```

### List Published Polls
```http
GET /polls?page=1&limit=10&sort=createdAt&order=desc
```

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10, max: 100)
- `sort` (string): Sort field (createdAt, totalVotes)
- `order` (string): Sort order (asc, desc)

## 🗳️ Voting System

### Cast Vote
```http
POST /votes
Content-Type: application/json

{
  "userId": 1,
  "pollOptionId": 2
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "vote": {
      "id": 1,
      "userId": 1,
      "pollOption": {
        "id": 2,
        "text": "Python"
      }
    },
    "poll": {
      "id": 1,
      "question": "What is your favorite programming language?",
      "totalVotes": 151,
      "options": [
        {
          "id": 1,
          "text": "JavaScript",
          "voteCount": 45,
          "percentage": 29.8
        },
        {
          "id": 2,
          "text": "Python",
          "voteCount": 61,
          "percentage": 40.4
        }
      ]
    }
  },
  "message": "Vote cast successfully"
}
```

### Get Poll Votes
```http
GET /votes/poll/{pollId}?page=1&limit=50
```

## 🔌 WebSocket Events

### Connection
```javascript
const socket = io('http://localhost:3000', {
  transports: ['websocket', 'polling'],
  timeout: 20000,
  forceNew: true
});
```

### Client Events

#### Join Poll Room
```javascript
socket.emit('join_poll', { 
  pollId: 1,
  userId: 1  // Optional for analytics
});
```

#### Leave Poll Room
```javascript
socket.emit('leave_poll', { pollId: 1 });
```

#### Subscribe to All Polls
```javascript
socket.emit('subscribe_all_polls');
```

### Server Events

#### Poll Updated
```javascript
socket.on('poll_updated', (data) => {
  console.log('Poll updated:', data);
  // data: { pollId, poll, timestamp }
});
```

#### Poll Data
```javascript
socket.on('poll_data', (data) => {
  console.log('Current poll data:', data);
  // data: { id, question, totalVotes, options }
});
```

#### Join Confirmation
```javascript
socket.on('joined_poll', (data) => {
  console.log('Joined poll:', data.pollId);
});
```

#### Error Handling
```javascript
socket.on('error', (error) => {
  console.error('Socket error:', error.message);
});
```

#### Connection Status
```javascript
socket.on('connect', () => {
  console.log('Connected to server');
});

socket.on('disconnect', (reason) => {
  console.log('Disconnected:', reason);
});

socket.on('reconnect', (attemptNumber) => {
  console.log('Reconnected after', attemptNumber, 'attempts');
});
```

## 🏥 Health & Monitoring

### Health Check
```http
GET /health
```

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "uptime": 3600,
  "version": "1.0.0",
  "environment": "production",
  "services": {
    "database": "connected",
    "websocket": "active",
    "memory": {
      "used": "45MB",
      "free": "155MB"
    }
  }
}
```

### Metrics Endpoint
```http
GET /metrics
```

**Response:**
```json
{
  "requests": {
    "total": 15420,
    "per_minute": 45,
    "errors": 12,
    "error_rate": 0.08
  },
  "websockets": {
    "active_connections": 234,
    "rooms": 15,
    "messages_sent": 8934
  },
  "database": {
    "connections": 8,
    "queries_per_second": 12.5,
    "avg_query_time": "45ms"
  }
}
```

## 🗄 Database Schema

### User
- `id` (Int, Primary Key)
- `name` (String)
- `email` (String, Unique)
- `passwordHash` (String)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### Poll
- `id` (Int, Primary Key)
- `question` (String)
- `isPublished` (Boolean)
- `userId` (Int, Foreign Key)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### PollOption
- `id` (Int, Primary Key)
- `text` (String)
- `pollId` (Int, Foreign Key)

### Vote
- `id` (Int, Primary Key)
- `userId` (Int, Foreign Key)
- `pollOptionId` (Int, Foreign Key)
- `pollId` (Int, Foreign Key)
- Unique constraint on `(userId, pollId)`

## 🏗 Project Structure

```
src/
├── index.js          # Entry point
├── app.js            # Express app setup
├── prisma.js         # Prisma client configuration
├── websocket.js      # Socket.IO setup and handlers
└── routes/
    ├── users.js      # User routes
    ├── polls.js      # Poll routes
    └── votes.js      # Vote routes

prisma/
└── schema.prisma     # Database schema

package.json          # Dependencies and scripts
README.md            # This file
```

## 🔧 Development Scripts

```bash
# Start development server with auto-reload
npm run dev

# Start production server
npm start

# Run database migrations
npm run db:migrate

# Generate Prisma client
npm run db:generate

# Open Prisma Studio
npm run db:studio
```

## 🛡 Security Features

- Password hashing with bcryptjs
- Input validation with express-validator
- SQL injection protection via Prisma
- CORS configuration
- Error handling without sensitive data exposure

## 🚀 Production Deployment

1. Set `NODE_ENV=production`
2. Use a production PostgreSQL database
3. Set secure JWT secrets
4. Configure proper CORS origins
5. Use a process manager like PM2
6. Set up reverse proxy (nginx)
7. Enable SSL/TLS

## 📈 Performance Considerations

- Database connection pooling via Prisma
- Efficient queries with proper indexing
- WebSocket room management
- Graceful shutdown handling
- Request logging and monitoring

---
**Happy Coding! 🚀**