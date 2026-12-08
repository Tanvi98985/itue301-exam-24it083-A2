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

## Frontend

### How to Run
1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` (already configured to point to `http://localhost:5000`):
   ```bash
   cp .env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Bundle Size

| Build Mode | Main JS Bundle Size | AgentPanel Chunk |
| --- | --- | --- |
| Before lazy loading | 173.39 kB (gzip: 56.11 kB) | Included in main bundle |
| After lazy loading | 174.37 kB (gzip: 56.58 kB) | 0.29 kB (`AgentPanel-DE2bztI4.js`, gzip: 0.23 kB) |

