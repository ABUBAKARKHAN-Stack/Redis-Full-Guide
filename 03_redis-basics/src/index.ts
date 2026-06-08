//? For Better Understanding Read README.md File

import express from 'express'
import Redis from 'ioredis'
import { SITE_BANNER_KEY } from './constants/main.constants'


const app = express()
app.use(express.json())


const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379")


//? How to set data in Redis?
/*
* In order to set data in Redis, we use the Redis method called `set()`.
* It usually takes two mandatory arguments: a Key and a Value.
* The Key must be unique and in string format.
* The Value can be stored in three formats (string, buffer, or number). Pick any format as per your needs.
* In Redis, we also have a concept called TTL (Time to Live). It defines how long a key exists in Redis. When this time expires, Redis automatically deletes the key. By default, keys without a TTL persist indefinitely.
* We have a POST endpoint (/banner) which sets the banner link in Redis with a 1-hour TTL and returns a response.
*/

app.post('/banner', async (req, res) => {
    const { bannerLink }: { bannerLink?: string } = req.body;

    if (!bannerLink) {
        return res
            .status(400)
            .json({
                status: 400,
                message: "Banner URL is required"
            })
    }

    await redis.set(SITE_BANNER_KEY, JSON.stringify(bannerLink), "EX", 3600)

    return res
        .status(200)
        .json({
            status: 200,
            success: true,
            message: "Banner Updated Successfully!"
        })
})


//? How to get data in Redis?
/*
* In order to retrieve data in Redis, we use the Redis method called `get()`.
* It usually takes one mandatory argument: the Key.
* We have a GET endpoint (/banner) which retrieves the banner details from Redis and returns a response.
*/

app.get('/banner', async (_req, res) => {

    const banner = await redis.get(SITE_BANNER_KEY)

    if (!banner) {
        return res
            .status(200)
            .json({
                status: 200,
                message: "Banner does not exist"
            })
    }

    return res
        .status(200)
        .json({
            status: 200,
            success: true,
            message: "Banner Fetched Successfully!",
            data: banner
        })
})


//? How to delete data in Redis?
/*
* In order to delete data in Redis, we use the Redis method called `del()`.
* It takes one mandatory argument: the Key.
* We have a DELETE endpoint (/banner) which deletes the banner details from Redis and returns a response.
*/

app.delete('/banner', async (_req, res) => {

    await redis.del(SITE_BANNER_KEY)

    return res
        .status(200)
        .json({
            status: 200,
            success: true,
            message: "Banner Deleted Successfully!",
        })
})


//? How to check if a key exists in Redis?
/*
* In order to check if a key exists in Redis, we use the Redis method called `exists()`.
* It takes one mandatory argument: the Key.
* We have a GET endpoint (/banner/exists) which checks for the existence of the banner key in Redis and returns a response.
*/
app.get("/banner/exists", async (_req, res) => {

    const exists = await redis.exists(SITE_BANNER_KEY)

    return res
        .status(200)
        .json({
            status: 200,
            success: true,
            exists: Boolean(exists)
        })
})

//? How to check the TTL of a key in Redis?
/*
* In order to check the TTL (Time to Live) of a key in Redis, we use the Redis method called `ttl()`.
* It takes one mandatory argument: the Key.
* We have a GET endpoint (/banner/ttl) which checks the TTL of the banner key in Redis and returns a response.
*/
app.get("/banner/ttl", async (_req, res) => {

    const ttl = await redis.ttl(SITE_BANNER_KEY)

    return res
        .status(200)
        .json({
            status: 200,
            success: true,
            ttl
        })
})



const PORT = process.env.PORT || 3000

app.listen(PORT, () => console.log("App is running on PORT:", PORT))
