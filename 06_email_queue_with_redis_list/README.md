# 📬 Redis Email Queue with Redis Lists

This folder introduces the idea of using Redis lists as a simple queue for background jobs. It demonstrates how to enqueue email jobs, process them one by one, and understand the FIFO behavior of Redis lists.

---

## 🎯 Purpose

The goal of this section is to show how Redis can be used as a lightweight job queue for tasks such as:

- sending emails
- processing background jobs
- handling queued work in a simple and fast way

In this example, each email request is stored as a JSON job in Redis and later popped from the queue for processing.

---

## 🧠 Core Concept

Redis lists are great for simple queues because they support:

- `LPUSH` to add a job to the left side of the list
- `RPOP` to remove the oldest job from the right side

This gives you a basic FIFO queue behavior, which is ideal for many simple background workflows.

---

## 📂 Files in This Folder

- `src/index.ts` — Express server with queue endpoints
- `src/constants/main.constants.ts` — stores the Redis queue key
- `package.json` — dependencies and dev script
- `.env` / `.env-sample` — environment configuration

---

## 🚀 Setup Instructions

### 1. Start Redis
From the repository root, run:

```bash
docker compose up -d
```

### 2. Create Environment File
Inside this folder, create your environment file:

```bash
cp .env-sample .env
```

### 3. Install Dependencies

```bash
npm install
```

or

```bash
bun install
```

### 4. Run the App

```bash
npm run dev
```

or

```bash
bun dev
```

The server will start on `http://localhost:3000`.

---

## 🧪 API Endpoints

### 1. Enqueue an Email Job

Send a `POST` request to:

```bash
POST /emails
```

Example body:

```json
{
  "to": "user@example.com",
  "subject": "Welcome",
  "body": "Hello from Redis queue"
}
```

### 2. Process One Job

Send a `GET` request to:

```bash
GET /emails/process-one
```

This removes one queued job from Redis and simulates sending an email.

---

## 💡 What You Will Learn

- how Redis lists work as queues
- how to use `LPUSH` and `RPOP`
- how to store structured jobs as JSON strings
- how to build a simple background-job workflow with Redis

---

## ✅ Summary

This example is a practical introduction to using Redis for job queues and is a great bridge between basic Redis operations and real-world backend systems.
