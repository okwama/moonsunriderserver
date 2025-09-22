# Riders App API (Server)

A NestJS-based API for managing rider delivery operations. This application allows riders to view assigned orders, update delivery status, capture client signatures, and manage delivery history.

## Features

- **Rider Authentication**: Secure login/logout with JWT tokens
- **Order Management**: View assigned orders and update delivery status
- **Delivery Tracking**: Start and complete deliveries with signature capture
- **Delivery History**: Track completed deliveries and statistics
- **Client Information**: Access client details and delivery addresses
- **Product Information**: View order items and product details

## Database Tables Used

- `Riders` - Rider information and authentication
- `sales_orders` - Main orders table
- `sales_order_items` - Order line items
- `Clients` - Customer/client information
- `Product` - Products being delivered

## Prerequisites

- Node.js (v16 or higher)
- MySQL/MariaDB database
- npm or yarn package manager

## Installation

1. **Navigate to the server directory**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   The `.env` file is already configured with your database settings:
   ```env
   # Database Configuration
   DB_HOST=102.130.125.52
   DB_PORT=3306
   DB_USERNAME=impulsep_bryan
   DB_PASSWORD=@bo9511221.qwerty
   DB_DATABASE=impulsep_moonsun

   # JWT Configuration
   JWT_SECRET=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
   JWT_EXPIRES_IN=1h
   JWT_REFRESH_EXPIRES_IN=7d

   # Cloudinary Configuration
   CLOUDINARY_CLOUD_NAME=otienobryan
   CLOUDINARY_API_KEY=825231187287193
   CLOUDINARY_API_SECRET=BSFpWhpwt3RrNaxnZjWv7WFNwvY

   # App Configuration
   PORT=3000
   NODE_ENV=development
   ```

4. **Run the application**
   ```bash
   # Development mode
   npm run start:dev

   # Production mode
   npm run build
   npm run start:prod
   ```

## API Documentation

Once the application is running, you can access the Swagger documentation at:
```
http://localhost:3000/api
```

## API Endpoints

### Authentication
- `POST /riders/login` - Rider login
- `POST /riders/logout` - Rider logout

### Rider Profile
- `GET /riders/profile` - Get rider profile
- `PUT /riders/device-info` - Update device information
- `GET /riders/delivery-history` - Get delivery history

### Orders
- `GET /orders/assigned` - Get assigned orders
- `GET /orders/:id` - Get order details
- `PUT /orders/:id/status` - Update order status
- `POST /orders/:id/start-delivery` - Start delivery
- `POST /orders/:id/complete-delivery` - Complete delivery
- `GET /orders/delivery-history` - Get delivery history

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Order Status Flow

1. **draft** → **confirmed** → **shipped** → **delivered**
2. Orders can be **cancelled** from confirmed or shipped status
3. Orders can be marked as **in payment** or **paid**

## Delivery Process

1. Rider logs in and views assigned orders
2. Rider starts delivery for confirmed orders
3. Rider updates order status to shipped
4. Rider completes delivery with client signature
5. Order status is updated to delivered

## Project Structure

```
server/
├── src/
│   ├── auth/                 # Authentication module
│   │   ├── guards/          # JWT guards
│   │   └── strategies/      # JWT strategy
│   ├── riders/              # Riders module
│   │   ├── entities/        # Rider entity
│   │   ├── dto/            # Data transfer objects
│   │   ├── riders.controller.ts
│   │   ├── riders.service.ts
│   │   └── riders.module.ts
│   ├── orders/              # Orders module
│   │   ├── entities/        # Order entities
│   │   ├── dto/            # Order DTOs
│   │   ├── orders.controller.ts
│   │   ├── orders.service.ts
│   │   └── orders.module.ts
│   ├── clients/             # Clients module
│   ├── products/            # Products module
│   ├── delivery/            # Delivery module
│   ├── app.controller.ts
│   ├── app.service.ts
│   ├── app.module.ts
│   └── main.ts
├── package.json
├── tsconfig.json
├── nest-cli.json
├── .env
├── env.example
├── db_structure.sql
└── README.md
```

## Development

### Running Tests
```bash
npm run test
npm run test:e2e
```

### Code Formatting
```bash
npm run format
npm run lint
```

## Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Set environment variables for production

3. Start the application:
   ```bash
   npm run start:prod
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
