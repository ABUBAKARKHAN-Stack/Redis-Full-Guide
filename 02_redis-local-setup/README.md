# 🛠️ Redis Local Setup

This folder focuses on setting up Redis locally on your development machine and integrating it into a simple backend stack (Express + Redis + MongoDB). 

## 📋 Purpose

The main goal of this section is to establish a working local playground where you can practice interacting with Redis programmatically using TypeScript/JavaScript. It serves as a starting template for building applications that require caching or session management.

---

## 📂 Included Resources

Here is a breakdown of the key files included in this setup:

* **`src/index.ts`** — An Express.js application configured with connections to both Redis (`ioredis`) and MongoDB (`mongoose`).
* **`package.json`** — Defintes development dependencies including Express, TypeScript, database drivers, and local scripts.
* **`.env-sample` / `.env`** — Configuration template for setting environment variables (e.g., Redis and MongoDB connection URLs, port settings).

---

## 🚀 Step-by-Step Setup

Follow these steps to run the local playground:

### 1. Spin Up Local Services
Make sure your Docker engine is running. Navigate to the **root** folder of this repository and start the database containers:
```bash
docker compose up -d
```
*This starts:*
* **Redis Stack** at `redis://localhost:6379` (with the **RedisInsight GUI** available at [http://localhost:8001](http://localhost:8001)).
* **MongoDB** at `mongodb://localhost:27017`.*

### 2. Configure Environment Variables
Inside this folder (`02_redis-local-setup`), create a `.env` file based on `.env-sample`:
```bash
cp .env-sample .env
```
Ensure the configuration points to your local instances:
```env
PORT=3000
REDIS_URL=redis://localhost:6379
MONGO_URL=mongodb://localhost:27017/chai_aur_redis
```

### 3. Install Dependencies
Install the required packages using your package manager of choice (`bun` or `npm`):
```bash
bun install
# or
npm install
```

### 4. Start the Application
Run the Express development server:
```bash
bun dev
# or
npm run dev
```

The server will start on `http://localhost:3000`. You can check the following endpoints to verify successful connections:
* **Redis Ping-Pong Test:** [http://localhost:3000/redis](http://localhost:3000/redis) — Should return `{"redis": "PONG"}` if Redis is connected.
* **MongoDB Status:** [http://localhost:3000/mongo](http://localhost:3000/mongo) — Should return `{"mongo": "connected", "database": "chai_aur_redis"}`.

---

## 💡 Key Learning Takeaways

1. **Local Isolation:** Docker Compose isolates database dependencies, ensuring you don't need to manually install Redis or MongoDB on your host operating system.
2. **Environment Configuration:** Keeping connection strings in a `.env` file prevents sensitive database credentials from being committed to Git.
3. **Driver Integration:** This project uses `ioredis` (a robust, full-featured Redis client for Node.js) to send commands and manage connection state asynchronously.
