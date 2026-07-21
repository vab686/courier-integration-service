# Courier Integration Service

A scalable courier integration service built using Node.js, Express, TypeScript, MongoDB, and the Adapter Pattern.

The project provides a unified API for integrating multiple courier partners while keeping business logic independent from courier-specific implementations.

---

# Features

- Adapter Pattern
- Factory Pattern
- UrbaneBolt API Integration
- Mock Courier Support
- JWT Token Cache
- Automatic Retry Mechanism
- MongoDB Persistence
- Tracking History
- Bulk Order Processing
- Global Error Handling
- Request Validation
- Structured Logging
- TypeScript Support

---

# Tech Stack

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- Axios
- JWT Token Cache

---

# Project Structure

```
src
├── adapters
├── bootstrap
├── cache
├── config
├── constants
├── controllers
├── dto
├── errors
├── interfaces
├── middleware
├── models
├── routes
├── services
├── types
├── utils
├── app.ts
└── server.ts
```

---

# Installation

## Clone Repository

```bash
git clone <repository-url>

cd courier-integration-service
```

---

## Install Dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file.

```env
PORT=3000

MONGODB_URI=mongodb://localhost:27017/courier

URBANEBOLT_BASE_URL=https://api.urbanebolt.com

URBANEBOLT_USERNAME=your_username

URBANEBOLT_PASSWORD=your_password

REQUEST_TIMEOUT=30000
```

---

## Build Project

```bash
npm run build
```

---

## Run Development

```bash
npm run dev
```

---

## Run Production

```bash
npm start
```

---

# Health Check

```
GET /health
```

Response

```json
{
    "success": true,
    "message": "Courier Integration Service is running."
}
```

---

# API Endpoints

## Create Order

```
POST /api/v1/orders
```

Request

```json
{
  "orderId": "ORD1001",
  "courierPartner": "urbanebolt",
  "customer": {
    "name": "John Doe",
    "phone": "9876543210",
    "email": "john@example.com"
  },
  "shippingAddress": {
    "address": "Street 1",
    "city": "Surat",
    "state": "Gujarat",
    "pincode": "395007"
  },
  "package": {
    "weight": 1,
    "length": 20,
    "breadth": 10,
    "height": 15,
    "description": "Books"
  },
  "payment": {
    "mode": "COD",
    "amount": 500
  }
}
```

---

## Bulk Orders

```
POST /api/v1/orders/bulk
```

---

## Get Order

```
GET /api/v1/orders/:orderId
```

---

## Track Order

```
GET /api/v1/orders/:orderId/track
```

---

## Tracking History

```
GET /api/v1/orders/:orderId/history
```

---

## Cancel Order

```
POST /api/v1/orders/:orderId/cancel
```

---

# Success Response

```json
{
  "success": true,
  "data": {}
}
```

---

# Error Response

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "orderId is required."
  }
}
```

---

# Architecture

```
Client

↓

Express

↓

Routes

↓

Middleware

↓

Controller

↓

Service

↓

Courier Factory

↓

Courier Adapter

↓

Courier API
```

---

# Supported Couriers

Current

- UrbaneBolt
- Mock Courier

Future

- Delhivery
- BlueDart
- XpressBees
- Ecom Express

---

# Logging

All application logs are structured JSON logs.

Example

```json
{
  "level": "INFO",
  "timestamp": "...",
  "message": "Order Created"
}
```

---

# Retry Strategy

Automatic retry for

- Network errors
- Connection reset
- Timeout
- HTTP 5xx

No retry for

- HTTP 400
- HTTP 401
- HTTP 404

---

# Design Patterns

- Adapter Pattern
- Factory Pattern
- Dependency Injection
- Service Layer Pattern

---

# Future Improvements

- Redis Token Cache
- Queue-based Order Processing
- Webhooks
- Docker Support
- Unit Tests
- Integration Tests
- OpenAPI (Swagger)
- Metrics (Prometheus)
- Rate Limiting
- Authentication

---

# License

MIT