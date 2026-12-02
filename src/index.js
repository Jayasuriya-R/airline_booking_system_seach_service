
const express = require('express')
const {serverConfig,logger} = require("./config")
const limiter = require("../src/utils/ratelimiter")
const {connectRedis} = require("./utils/redisClient/redisClient")

const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
const apiRouter = require("./routes")
app.use(limiter)
app.use ('/api',apiRouter)

app.listen(serverConfig.PORT,async()=> {
    console.log("App started on port :" + serverConfig.PORT);
    await connectRedis()
})