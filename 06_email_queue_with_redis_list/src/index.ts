//? For Better Understanding, Read the README.md File

import express from 'express'
import Redis from 'ioredis'
import { QUEUE_KEY } from './constants/main.constants'

const app = express()
app.use(express.json())

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379")

/*
? What are queues in Redis?
* Queues are a type of list where we push (add) and pop (remove) data.
* This data is commonly called a **JOB**.
*
* There are standard ways to push and pop jobs from a queue. We're going to use LPUSH and RPOP.
* This means we'll push jobs from the left and pop them from the right.
* This follows the **FIRST IN FIRST OUT (FIFO)** mechanism.
*
* We could also use RPUSH and LPOP since they also maintain FIFO. In this example, we'll use LPUSH and RPOP.
*
* Let's understand this with a simple example.
*
* Imagine a line of students waiting outside an exam hall. To make it easier to visualize, imagine the line is horizontal, from left to right.
*
* Every new student joins the line from the left side, while the student who has been waiting the longest enters the exam hall from the right side after inspection.
*
* Redis queues work the same way. New jobs are added from the left using LPUSH, and the oldest jobs are removed from the right using RPOP. This guarantees that the first job added is also the first job processed (FIFO).
*
* Now let's implement a simple email queue system using this approach.
*/

/*
? How do we push a job into a queue?
* Redis provides several built-in methods for pushing data into a queue, but we'll use LPUSH.
* lpush() takes two arguments:
*   1. queue_key
*   2. the job in string format
*
* As a standard practice, always include a createdAt field in the job.
* This helps identify when the job was created and pushed into the queue.
*/
app.post("/emails", async (request, response) => {
    const {
        to,
        subject,
        body
    } = request.body;

    const job = {
        to,
        subject,
        body,
        createdAt: new Date().toISOString()
    }

    await redis.lpush(QUEUE_KEY, JSON.stringify(job))

    response
        .status(201)
        .json({
            queued: true,
            job
        })
})


/*
? How do we pop a job from a queue?
* Redis provides several built-in methods for removing data from a queue, but we'll use RPOP.
* rpop() takes one argument, which is the queue_key.
* This should always be the same queue key, so as a standard practice,
* store it in a constants file to prevent typos.
*
* We need to parse the job because it was stored as a JSON string.
*/
app.get('/emails/process-one', async (_request, response) => {
    const raw = await redis.rpop(QUEUE_KEY);
    if (!raw) return response.status(404).json({ message: "Job not found" });
    const job = JSON.parse(raw)

    //! NOTE: In the real world, this is where you would call an email service or another external API.

    response.status(200).json({
        success: true,
        message: "Email sent successfully!",
        job
    })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => console.log(`App is running on PORT: ${PORT}`))