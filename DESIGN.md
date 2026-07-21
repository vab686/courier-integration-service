# Courier Integration Service Design

---

# Objective

Build a scalable courier integration layer that allows switching courier partners without changing business logic.

---

# Architecture

```
                   Client
                      │
                      ▼
                 Express Server
                      │
                 Order Routes
                      │
               Validation Middleware
                      │
               Order Controller
                      │
                 Order Service
                      │
          ┌───────────┴────────────┐
          ▼                        ▼
     MongoDB                Courier Factory
                                     │
                 ┌───────────────────┴──────────────────┐
                 ▼                                      ▼
          UrbaneBolt Adapter                    Mock Adapter
                 │
                 ▼
          UrbaneBolt REST API
```

---

# Design Principles

- Single Responsibility Principle
- Open/Closed Principle
- Dependency Inversion
- Separation of Concerns

---

# Why Adapter Pattern?

Every courier exposes different APIs.

Example

```
UrbaneBolt

POST /manifest
```

Another courier

```
POST /shipment/create
```

Business logic should not know these differences.

Instead

```
OrderService

↓

CourierAdapter

↓

Courier Implementation
```

Adding another courier only requires implementing another adapter.

---

# Why Factory Pattern?

Without Factory

```
if(partner==="urbanebolt")
```

```
else if(partner==="delhivery")
```

```
else if(partner==="xpressbees")
```

Factory removes these conditions.

```
CourierFactory

↓

Returns Correct Adapter
```

No business logic changes.

---

# Request Flow

Create Order

```
Client

↓

Route

↓

Validation

↓

Controller

↓

Order Service

↓

Courier Factory

↓

UrbaneBolt Adapter

↓

Manifest API

↓

MongoDB

↓

Response
```

---

Track Order

```
Client

↓

Order Service

↓

Tracking API

↓

Update MongoDB

↓

Save Tracking History
```

---

Cancel Order

```
Client

↓

Cancel API

↓

Update Database

↓

Tracking History
```

---

# Folder Responsibilities

## adapters

Courier-specific implementations.

---

## services

Business logic.

---

## controllers

HTTP request handling.

---

## middleware

Validation

Error handling

Async wrapper

---

## models

MongoDB schemas.

---

## dto

Public API contracts.

---

## cache

JWT token cache.

---

## utils

Retry

Logger

---

## routes

API endpoint definitions.

---

# MongoDB Design

Orders Collection

```
Order

↓

Latest Status

↓

AWB

↓

Courier Order ID
```

Tracking History

```
Order

↓

CREATED

↓

PICKED

↓

IN_TRANSIT

↓

DELIVERED
```

History never changes.

---

# Token Management

```
Request

↓

Check Cache

↓

Available?

↓

Yes

↓

Use Token

↓

No

↓

Authenticate

↓

Store Token

↓

Continue Request
```

---

# Retry Strategy

Retry

- Timeout
- Network Error
- HTTP 500
- HTTP 502
- HTTP 503

Do Not Retry

- Validation Errors
- Authentication Errors
- Bad Requests

---

# Error Handling

```
Throw ValidationError

↓

Global Error Handler

↓

400 Response
```

```
Throw NotFoundError

↓

404 Response
```

```
Throw CourierError

↓

502 Response
```

---

# Extending the System

To add a new courier

### Step 1

Create

```
DelhiveryAdapter.ts
```

### Step 2

Extend

```
CourierAdapter
```

### Step 3

Implement

- authenticate()
- createOrder()
- trackOrder()
- cancelOrder()

### Step 4

Register

```ts
CourierFactory.register(
  "delhivery",
  new DelhiveryAdapter()
);
```

No changes required in

- Controller
- Service
- Routes
- Models

---

# Assumptions

- Every order has a unique orderId.
- Courier partner is provided in the request.
- MongoDB is available.
- JWT authentication is required by UrbaneBolt.
- Tracking history is immutable.

---

# Scalability

Future enhancements

- Redis Cache
- Kafka/RabbitMQ
- Event Driven Architecture
- Webhooks
- Distributed Tracing
- OpenTelemetry
- Prometheus
- Kubernetes
- Multi-region Deployment

---

# Security Considerations

- Environment variables for secrets
- JWT caching
- Request validation
- Centralized error handling
- No sensitive information returned in API responses

---

# Conclusion

The project follows a clean layered architecture with the Adapter Pattern and Factory Pattern to isolate courier-specific implementations from business logic.

This design allows new courier partners to be integrated with minimal code changes while maintaining a consistent internal API, making the system scalable, maintainable, and easy to extend.