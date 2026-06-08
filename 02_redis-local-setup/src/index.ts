//? For Better Understanding Read README.md File

import express from 'express'
import mongoose from 'mongoose'
import Redis from 'ioredis'

const app = express()

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379")

app.get("/redis", async (req, res) => {
    const reply = await redis.ping()

    return res
        .status(200)
        .json({ redis: reply })
})

app.get("/mongo", async (req, res) => {
    const url = process.env.MONGO_URL || "mongodb://localhost:27017/chai_aur_redis"

    if (mongoose.connection.readyState === 0) {
        await mongoose.connect(url)
    }

    return res
        .status(200)
        .json({
            mongo: "connected",
            database: mongoose.connection.name
        })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => console.log("App is running on PORT:", PORT))