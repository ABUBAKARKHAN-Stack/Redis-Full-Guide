# 🚀 Redis Learning Journey

Welcome to the **Redis Learning Journey** repository! 📚 This repository serves as a personal handbook, revision notes, and practical implementation guide for learning Redis from scratch up to advanced concepts. Whether you are a beginner looking to understand the basics or an experienced developer needing a quick reference, you'll find structured notes, code examples, and runnable setups here.

---

## 💡 What is Redis?

**Redis** (Remote Dictionary Server) is an open-source, in-memory data structure store. It is widely used as a **database**, **cache**, **message broker**, and **streaming engine**. 

### Why is Redis so useful?
* **Blazing Fast Performance:** Stores all data in RAM, offering sub-millisecond response times.
* **Rich Data Structures:** Supports Strings, Lists, Sets, Sorted Sets, Hashes, Streams, Geospatial indexes, and Bitmaps.
* **Atomicity & Simplicity:** Operations are atomic and run in a single-threaded event loop, avoiding concurrency issues.
* **Versatility:** Easily handles caching, session storage, pub/sub messaging, rate limiting, and distributed locking.

---

## 📁 What You'll Find in This Repository

This repository is organized into structured folders that mirror a step-by-step learning progression. Each folder contains its own README with practical notes, code examples, and setup instructions.

* **[01_foundation-of-redis/](01_foundation-of-redis/readme.md)**
  Detailed conceptual notes covering Redis fundamentals, key characteristics, and real-world use cases (such as OTP verification, rate limiting, and caching).
* **[02_redis-local-setup/](02_redis-local-setup)**
  A practical hands-on folder focused on running Redis locally using Docker Compose, integrating it with a Node.js/Express backend and MongoDB.
* **[03_redis-basics/](03_redis-basics)**
  A hands-on folder covering Redis CRUD operations (Set, Get, Delete, Exists) via an Express.js API integration.
* **[06_email_queue_with_redis_list/](06_email_queue_with_redis_list)**
  A simple Redis queue example showing how to enqueue and process email jobs using Redis lists and the FIFO pattern.
* **`docker-compose.yml`**
  A root-level Docker configuration file that makes spinning up Redis and MongoDB instances extremely simple.

### 📚 Recommended Learning Path

1. Start with [01_foundation-of-redis/](01_foundation-of-redis/readme.md) for the core concepts.
2. Move to [02_redis-local-setup/](02_redis-local-setup) to run Redis locally.
3. Practice basic Redis commands in [03_redis-basics/](03_redis-basics).
4. Explore queue-based workflows in [06_email_queue_with_redis_list/](06_email_queue_with_redis_list).

---

## ⚙️ Setup & Installation

Follow these steps to clone the repository and run the local development environment.

### 1. Clone the Repository
```bash
git clone https://github.com/ABUBAKARKHAN-Stack/Redis-Full-Guide.git
cd Redis-Full-Guide
```

### 2. Run Local Databases (Docker)
Ensure you have Docker and Docker Compose installed, then spin up the Redis Stack and MongoDB containers:
```bash
docker compose up -d
```
*This will start:*
* **Redis Stack** (Redis server on port `6379` and **RedisInsight GUI** on port `8001`). Open [http://localhost:8001](http://localhost:8001) in your browser to visualize your Redis keys!
* **MongoDB** on port `27017` in the background.

### 3. Navigate and Run Sub-Projects
To run individual application examples (such as the local setup backend):
```bash
cd 02_redis-local-setup
npm install      # or bun install
npm run dev      # or bun dev
```

---

## 🎯 Who Is This Repository For?

* **Beginners:** Anyone starting their journey with key-value databases and caching.
* **Developers:** Engineers looking for reference implementations of Redis in backend applications.
* **Students/Students of Code:** A revision guide containing concise explanations and step-by-step setups.

---

## 🤝 Contributing

Contributions are welcome! If you find a typo, want to improve notes, or add more Redis command examples:
1. Fork this repository.
2. Create a feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'Add some amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

---

## 👨‍💻 Author

**Abubakar Aijaz**
* 🐙 **GitHub:** [github.com/ABUBAKARKHAN-Stack](https://github.com/ABUBAKARKHAN-Stack)
* 💼 **LinkedIn:** [linkedin.com/in/abubakar-aijaz-dev](https://pk.linkedin.com/in/abubakar-aijaz-dev)
