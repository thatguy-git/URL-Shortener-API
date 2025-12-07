🔗 Redis URL Shortener

A high-performance URL shortener built with Node.js, Express, TypeScript, and Redis Cloud.

FEATURES

Fast Redirection: Uses Redis for sub-millisecond read access.

Robust Error Handling: Handles network blips and Redis connection issues gracefully.

TypeScript: Type-safe codebase for better maintainability.

Scalable: Configured with production-ready Redis settings (auto-pipelining, connection backoff).

TECH STACK
Runtime: Node.js (ESM)

Language: TypeScript

Framework: Express.js

Database: Redis (via ioredis)

Tools: ts-node, nodemon, dotenv

ENV VARIABLES

Create a .env file in the root directory. You must provide the REDIS_URL.

# Required: Connection string for your Redis Cloud instance

REDIS_URL=redis://default:yourpassword@redis-12345.c1.region.cloud.redislabs.com:12345

# Optional: Server port (defaults to 3000)

PORT=3000

GETTING STARTED

1. Install Dependencies

npm install

2. Run in Dev Mode

Starts the server with nodemon for hot-reloading.

npm run dev

3. Build & Run for Production

npm run build
npm start

API ENDPOINTS

1. Shorten a URL

Endpoint: POST /shorten

Creates a short ID for a given long URL.

Request Body:

{
"url": "[https://www.google.com/search?q=redis+documentation](https://www.google.com/search?q=redis+documentation)"
}

Response (201 Created):

{
"shortId": "a1b2c3",
"shortUrl": "http://localhost:3000/a1b2c3"
}

Curl Test:

curl -X POST http://localhost:3000/shorten \
 -H "Content-Type: application/json" \
 -d '{"url": "[https://www.example.com](https://www.example.com)"}'

2. Redirect

Endpoint: GET /:id

Redirects the user to the original URL associated with the ID.

Example:
Open your browser and visit: http://localhost:3000/a1b2c3

Behavior:

Success: Redirects to the original URL (HTTP 302).

Error: Returns 404 Not Found if the ID does not exist.
