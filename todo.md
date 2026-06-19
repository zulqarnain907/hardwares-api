Act as a Senior NestJS Architect.

Build a production-ready backend using NestJS, PostgreSQL, Prisma ORM, JWT Authentication, Redis, Swagger, Docker and AWS S3 compatible file storage.

This backend will serve TWO frontend applications:

1. Admin Panel (React Vite)
2. Customer/User Application (React Vite)

Use a SINGLE backend with role-based access control.

=================================================
BUSINESS
=================================================

Company Name: Ali Bhai Hardware

Business Type:
Lock Manufacturer and Hardware Supplier

Products:
- Round Padlock
- Safety Padlock
- Disc Padlock
- Brass Padlock
- SS Padlock
- Shutter Lock
- Combination Lock
- Tower Bolt
- Butterfly Lock
- Iron Padlock
- Cupboard Lock
- Lockout Padlock

=================================================
AUTHENTICATION
=================================================

Use JWT Authentication.

Roles:

1. SUPER_ADMIN
2. ADMIN
3. MANAGER
4. STAFF
5. CUSTOMER

Implement:

- Login
- Register
- Refresh Token
- Logout
- Forgot Password
- Reset Password
- Change Password
- Email Verification
- Role Guards
- Permissions Guards

=================================================
ADMIN PANEL FEATURES
=================================================

Dashboard APIs

Provide:

- Total Orders
- Total Revenue
- Total Customers
- Total Products
- Monthly Sales
- Monthly Orders
- Low Stock Products
- Pending Orders
- Dispatch Statistics
- track of payments 

=================================================
USER MANAGEMENT
=================================================

Admin can:

- Create User
- Update User
- Delete User
- Block User
- Activate User
- Assign Role
- View User Activity

Customer fields:

- Name
- Email
- Phone
- Password
- Address
- State
- City
- Pincode

=================================================
PRODUCT MANAGEMENT
=================================================

Create complete product catalog.

Product Fields:

- Name
- Slug
- SKU
- Description
- Category
- Material
- Price
- MOQ
- Images
- Weight
- Sizes
- Certifications
- Lead Time
- Stock Quantity
- Active Status

Features:

- CRUD
- Search
- Filter
- Pagination
- Product Images Upload
- Soft Delete

=================================================
CATEGORY MANAGEMENT
=================================================

CRUD APIs

Fields:

- Name
- Slug
- Description
- Image

=================================================
INVENTORY MANAGEMENT
=================================================

Warehouse Module

Track:

- Product
- Warehouse Location
- Rack
- Large Boxes
- Small Boxes
- Loose Units
- Total Quantity in units

Features:

- Stock In
- Stock Out
- Inventory Adjustment
- Inventory Logs
- Inventory History


=================================================
ORDER MANAGEMENT
=================================================

Customer can:

- Add To Cart
- Update Cart
- Remove From Cart
- Place Order

Order Status:

- PENDING
- CONFIRMED
- PROCESSING
- PACKED
- DISPATCHED
- DELIVERED
- CANCELLED

Order Fields:

- Order Number
- Customer
- Order Items
- Quantity
- Total Amount
- Shipping Address
- Payment Status
- Order Status

Admin can:

- Update Status
- Assign Dispatch
- Generate Invoice PDF

=================================================
DISPATCH MANAGEMENT
=================================================

Fields:

- Dispatch Number
- Order
- Tracking Number
- Courier Partner
- Dispatch Date
- Estimated Delivery Date
- Status

Features:

- Dispatch Tracking
- Delivery Confirmation

=================================================
PAYMENT MANAGEMENT
=================================================

Support:

- Cash On Delivery
- Bank Transfer

Payment Status:

- PENDING
- SUCCESS
- FAILED
- REFUNDED

Store:

- Transaction Id
- Payment Method
- Amount
- Invoice

we do not need to integrate pament service
=================================================
CUSTOMER ENQUIRY MANAGEMENT
=================================================

Customer can submit enquiries.

Fields:

- Name
- Company
- Email
- Phone
- Message
- Products Interested

Admin can:

- Add Notes
- Update Status

Statuses:

- NEW
- CONTACTED
- CONVERTED
- CLOSED

=================================================
NOTIFICATIONS
=================================================

System Notifications

Events:

- New Order
- New Customer
- Low Stock
- Dispatch Delayed
- New Enquiry

Store notification history.

=================================================
AUDIT LOGS
=================================================

Track every action.

Store:

- User
- Action
- Module
- IP Address
- Timestamp

=================================================
FILE MANAGEMENT
=================================================

Upload:

- Product Images
- Invoices
- Receipts
- User Documents

Use AWS S3 compatible storage.

=================================================
REPORTS
=================================================

Generate APIs:

- Sales Report
- Order Report
- Inventory Report
- Customer Report
- Revenue Report

Support:

- CSV Export
- Excel Export
- PDF Export

=================================================
TECHNICAL REQUIREMENTS
=================================================

Use:

NestJS
PostgreSQL
Prisma
Redis
JWT
Passport
Swagger
Class Validator
Docker
S3 Storage

=================================================
PROJECT STRUCTURE
=================================================

Create modules:

auth
users
roles
permissions
products
categories
inventory
orders
cart
payments
dispatch
enquiries
notifications
audit-logs
reports
files
dashboard

=================================================
OUTPUT
=================================================

Generate:

1. Complete folder structure
2. Database schema
3. Prisma schema
4. DTOs
5. Controllers
6. Services
7. Guards
8. Middleware
9. Swagger Documentation
10. Seed Data
11. Docker Setup
12. Environment Variables
13. API Endpoints List
14. RBAC Implementation
15. Production Ready Architecture