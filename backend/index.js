const express = require('express')
// const PrismaClient = require("./generated/prisma")
// import {PrismaClient} from '@prisma/client'
const { PrismaClient } = require('./generated/prisma');
const cors = require('cors')

const app = express()
app.use(express.json())
app.use(cors())

const prisma = new PrismaClient()

app.get('/me', (req, res) => {
    res.send("hey world")
})

// username, email, password
app.post("/signup", async (req, res) => {
    const body = req.body
//     //{
    // username: ,
    // email: ,
    // password

// }

    const user = await prisma.user.create({
        data: {
            username: body.username,
            email: body.email,
            password: body.password
        }
    })

    res.json({
        user
    })

})

//asynchronus tasks

app.listen(3000)