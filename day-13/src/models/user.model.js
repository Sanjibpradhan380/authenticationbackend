const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name : String,
    email:{
        type: String,
        unique: [true,"with this mail user account already exists."]
    },
    password : String
})

const userModel = mongoose.model("user",userSchema)

module.exports = userModel