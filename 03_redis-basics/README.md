# 🧭 Redis Basics

This folder covers the fundamental CRUD (Create, Read, Update, Delete) operations in Redis using an Express.js backend and the `ioredis` library. It demonstrates how to connect to Redis, manage simple keys, check for existence, and structure your basic data.

---

## 📋 Key Concepts Explained

In Redis, everything is stored as **Key-Value** pairs. To manage these, we use four basic operations:

### 1. Setting Data (`set`)
* **Method:** `redis.set(key, value, ...options)`
* **Usage:** Used to store a value under a unique key.
* **Arguments:** 
  * `Key` (string, must be unique)
  * `Value` (can be a string, number, or buffer)
  * `Options` (optional: e.g., `"EX"`, `seconds` to set an expiration Time To Live (TTL))
* **TTL (Time to Live):** By specifying `"EX"`, `3600`, you tell Redis to automatically delete the key after 3600 seconds (1 hour). By default, keys have no TTL and persist indefinitely.
* **Best Practice:** For complex structures (like objects or arrays), serialize them into strings using `JSON.stringify()` before saving.

### 2. Getting Data (`get`)
* **Method:** `redis.get(key)`
* **Usage:** Retrieves the string value associated with the specified key.
* **Arguments:** `Key`
* **Handling Nulls:** If the key does not exist, Redis returns `null`.

### 3. Deleting Data (`del`)
* **Method:** `redis.del(key)`
* **Usage:** Deletes the key and its associated value.
* **Arguments:** `Key`

### 4. Checking Key Existence (`exists`)
* **Method:** `redis.exists(key)`
* **Usage:** Checks if a key exists in the database.
* **Returns:** `1` if the key exists, `0` if it does not.

### 5. Checking Key TTL (`ttl`)
* **Method:** `redis.ttl(key)`
* **Usage:** Checks the remaining Time To Live (TTL) of an expiring key.
* **Returns:** 
  * The remaining TTL in seconds (e.g., `3599` if it has 1 hour left).
  * `-1` if the key exists but does not have an associated expiration time.
  * `-2` if the key does not exist.

---

## 📂 Included Resources

* **`src/index.ts`** — Express server implementing the REST API endpoints to demonstrate Redis CRUD.
* **`src/constants/main.constants.ts`** — Defines the central Redis key names (e.g., `SITE_BANNER_KEY = "app:banner"`) to prevent magic strings.
* **`package.json`** — Script configurations and packages (`express`, `ioredis`, `@types`).

---

## 🚀 Setup & Running Instructions

### 1. Start Docker Containers (Root)
First, ensure that the Redis service is running locally from the root folder:
```bash
# Run from the root of the project
docker compose up -d
```

### 2. Configure Environment Variables
Inside this folder (`03_redis-basics`), create a `.env` file based on `.env-sample`:
```bash
cp .env-sample .env
```
Ensure it points to your running Redis instance:
```env
PORT=3000
REDIS_URL=redis://localhost:6379
```

### 3. Install Dependencies
```bash
bun install
# or
npm install
```

### 4. Run the Dev Server
```bash
bun dev
# or
npm run dev
```

---

## 🧪 API Reference & Testing

Once the server is running on `http://localhost:3000`, you can interact with the following API endpoints using Postman, Thunder Client, or cURL:

### 📥 1. Create / Update Banner Link
Sets the banner link under the key `app:banner` with a 1-hour (3600 seconds) expiration (TTL).
* **Request:** `POST http://localhost:3000/banner`
* **Body (JSON):**
  ```json
  {
    "bannerLink": "https://example.com/images/banner.png"
  }
  ```
* **Response:**
  ```json
  {
    "status": 200,
    "success": true,
    "message": "Banner Updated Successfully!"
  }
  ```

### 📤 2. Get Banner Details
Retrieves the saved banner link.
* **Request:** `GET http://localhost:3000/banner`
* **Response:**
  ```json
  {
    "status": 200,
    "success": true,
    "message": "Banner Fetched Successfully!",
    "data": "\"https://example.com/images/banner.png\""
  }
  ```

### ❓ 3. Check if Banner Key Exists
Verifies whether the banner key is set in Redis database.
* **Request:** `GET http://localhost:3000/banner/exists`
* **Response:**
  ```json
  {
    "status": 200,
    "success": true,
    "exists": true
  }
  ```

### ⏱️ 4. Check Remaining TTL of Banner
Retrieves the remaining Time To Live (in seconds) of the banner key.
* **Request:** `GET http://localhost:3000/banner/ttl`
* **Response:**
  ```json
  {
    "status": 200,
    "success": true,
    "ttl": 3584
  }
  ```

### 🗑️ 5. Delete Banner Details
Removes the banner key from Redis.
* **Request:** `DELETE http://localhost:3000/banner`
* **Response:**
  ```json
  {
    "status": 200,
    "success": true,
    "message": "Banner Deleted Successfully!"
  }
  ```
