# Ali Bhai Hardware - NestJS Backend

Production-ready NestJS backend for Ali Bhai Hardware - Lock Manufacturer and Hardware Supplier.

## Features

- **JWT Authentication** with Refresh Token
- **Role-Based Access Control (RBAC)** - SUPER_ADMIN, ADMIN, MANAGER, STAFF, CUSTOMER
- **Product Management** (CRUD, Search, Filter, Pagination, Soft Delete)
- **Category Management**
- **Inventory Management** (Multi-warehouse, Stock In/Out, Logs)
- **Shopping Cart** - Add/Update/Remove items
- **Order Management** - Full order lifecycle (PENDING → DELIVERED)
- **Payment Management** - COD, Bank Transfer support
- **Dispatch Tracking** - Courier partner, tracking number
- **Customer Enquiries** management
- **Real-time Notifications**
- **Audit Logs** - Track every action
- **File Upload** - AWS S3 compatible storage
- **Reports** - CSV, Excel, PDF export
- **Dashboard** - Sales, revenue, customer, product stats
- **Swagger Documentation** - `/api/docs`
- **Docker** support

## Tech Stack

- NestJS
- PostgreSQL
- Prisma ORM
- Redis
- JWT + Passport
- Swagger
- Class Validator
- Docker

## Quick Start

### Prerequisites

- Node.js >= 20
- PostgreSQL >= 14
- Redis >= 7
- Docker & Docker Compose (optional)

### Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start with Docker
docker-compose up -d
```

### Database Setup

```bash
# Generate Prisma client
npm run prisma:generate

# Run migrations (requires local PostgreSQL)
npm run prisma:migrate

# Seed database with roles and super admin
npm run prisma:seed
```

### Development

```bash
# Start development server
npm run start:dev

# Server runs on http://localhost:3000
# Swagger docs at http://localhost:3000/api/docs
```

## API Endpoints

| Module | Endpoint | Auth Required |
|--------|----------|--------------|
| Auth | POST /api/auth/login | No |
| Users | GET /api/users | Admin/Manager |
| Products | GET /api/products | No (read), Yes (write) |
| Categories | GET /api/categories | No |
| Inventory | GET /api/inventory | Admin/Manager |
| Cart | GET /api/cart | Yes (Customer) |
| Orders | GET /api/orders | Yes |
| Payments | GET /api/payments | Yes |
| Dispatch | GET /api/dispatch | Yes |
| Enquiries | POST /api/enquiries | Yes |
| Notifications | GET /api/notifications | Yes |
| Files | POST /api/files/upload | Yes |
| Reports | GET /api/reports/sales | Yes |
| Dashboard | GET /api/dashboard/stats | Yes |

### Default Credentials

```
Email: admin@alibhaihardware.com
Password: admin123
Role: SUPER_ADMIN
```

## Project Structure

```
src/
├── auth/              # JWT authentication, login, strategies
├── users/             # User management
├── products/          # Product CRUD
├── categories/        # Category management
├── inventory/         # Warehouse/inventory tracking
├── orders/            # Order management
├── cart/              # Shopping cart
├── payments/          # Payment processing
├── dispatch/          # Dispatch tracking
├── enquiries/         # Customer enquiries
├── notifications/     # System notifications
├── audit-logs/        # Audit trail
├── reports/           # Sales, order, inventory reports
├── files/             # File upload/S3
├── dashboard/         # Stats & analytics
├── common/
│   ├── guards/        # Roles & Permissions guards
│   ├── decorators/    # @Roles, @RequirePermissions
│   ├── enums/         # UserRole, Permission enums
│   ├── database/      # Prisma service
│   └── interfaces/    # Shared interfaces
├── config/            # Configuration
└── main.ts            # App entry point
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| DATABASE_URL | PostgreSQL connection string | - |
| JWT_SECRET | JWT signing secret | - |
| JWT_EXPIRY | JWT expiration | 1d |
| REDIS_HOST | Redis host | localhost |
| REDIS_PORT | Redis port | 6379 |
| S3_ENDPOINT | S3-compatible endpoint | - |
| PORT | App port | 3000 |

## Scripts

```bash
npm run build          # Build application
npm run start:dev      # Start with hot reload
npm run prisma:generate # Generate Prisma client
npm run prisma:migrate  # Run migrations
npm run prisma:seed     # Seed database
npm run prisma:studio   # Open Prisma Studio
```

## License

Proprietary - Ali Bhai Hardware