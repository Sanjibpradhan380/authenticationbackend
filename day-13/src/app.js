const express = require("express")
const authRouter = require("./routes/auth.routes")
const cookieParser = require("cookie-parser")

const app = express()
app.use(cookieParser()) //it must be first line then others
app.use(express.json())
app.use("/api/auth",authRouter)

module.exports = app