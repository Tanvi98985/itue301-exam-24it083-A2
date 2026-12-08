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

## Cache Response Times

| Request # | Type (MISS/HIT) | Time (ms) |
| --- | --- | --- |
| 1 | MISS | TBD |
| 2 | MISS | TBD |
| 3 | MISS | TBD |
| Average (MISS) | MISS | TBD |
| 4 | HIT | TBD |
| 5 | HIT | TBD |
| 6 | HIT | TBD |
| Average (HIT) | HIT | TBD |

_Interpretation: TBD (compare average MISS vs HIT latency from Postman)._

## Scaling Analysis

When running 3 SwiftParcel backend instances behind a load balancer, `node-cache` breaks because each instance maintains its own isolated in-memory cache: a `PATCH /api/v1/hubs/:id` request only invalidates the cache on the single instance that handled it, leaving the other two instances serving stale hub data. Similarly, Node's in-process `EventEmitter` only dispatches `'parcel-booked'` events within the originating process, so events are not shared across instances and any pending background notification is lost if that instance crashes. To achieve **stateless service design**—where instances hold no local state and any instance can handle any request—`node-cache` should be replaced with a shared external cache like **Redis**, and `EventEmitter` should be replaced with an external message queue such as **RabbitMQ**, **BullMQ**, or **Kafka**.


