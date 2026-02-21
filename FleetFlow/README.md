# FleetFlow Backend

A production-ready, modular, and scalable REST API for a centralized fleet and logistics management platform written in Node.js, Express, TypeScript, and Prisma.

## Setup Instructions

**Prerequisites:** Node.js (v18+) and PostgreSQL installed.

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   Open `.env` and configure your `DATABASE_URL` (ensure PostgreSQL is running) and `JWT_SECRET`.
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/fleetflow?schema=public"
   ```

3. **Database Migration & Generation**
   Push the schema to your database and generate Prisma client:
   ```bash
   npx prisma db push
   npx prisma generate
   ```

4. **Seed the Database**
   Fill the database with initial users, vehicles, and drivers:
   ```bash
   npm run seed
   ```

5. **Run the Application**
   ```bash
   npm run dev
   ```

6. **API Documentation**
   Once running, you can access the Swagger UI documentation at:
   `http://localhost:3000/api-docs`

## Features Included
- **Authentication & RBAC**: JWT-based auth with Role checking (Fleet Manager, Dispatcher, Safety Officer, Financial Analyst).
- **Vehicles & Drivers API**: Full CRUD with relational statuses and license expiry validations.
- **Trips**: Transactional creation ensuring vehicle load doesn't exceed capacity, locking vehicles and drivers to ON_TRIP status.
- **Maintenance & Fuel Logs**: Adding maintenance auto-sets vehicle status to IN_SHOP.
- **Analytics**: Endpoints to calculate Return on Investment (ROI), fuel efficiency, and aggregate dashboard stats.
