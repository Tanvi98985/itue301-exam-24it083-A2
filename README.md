# SwiftParcel Courier Booking & Tracking System

## Backend

### How to Run
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and update values if needed:
   ```bash
   cp .env.example .env
   ```
4. Seed the database with initial hubs, an agent user, and a customer user:
   ```bash
   npm run seed
   ```
5. Start the server:
   ```bash
   npm start
   ```

### MongoDB Setup
1. Install MongoDB Community Server locally or create a free MongoDB Atlas cluster.
2. Ensure the MongoDB service is running (default local URI: `mongodb://127.0.0.1:27017/swiftparcel`).
3. Set `MONGO_URI` in `backend/.env` to your MongoDB connection string before running `npm run seed` and `npm start`.

### Richardson Maturity Model
**Level 2**

This API uses resource-oriented noun URIs (such as `/api/v1/hubs` and `/api/v1/parcels`) combined with standard HTTP verbs (`GET`, `POST`, `PATCH`) and meaningful HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`). It does not reach Level 3 because responses do not include hypermedia (HATEOAS) links for state transitions.
