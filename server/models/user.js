const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    fullName:{
        type: String,
        required: true,
        trim: true
    },
    email:{
        type: String,
        required: true,
    },
    zip:{
        type: String,
        required: true,
    },
    location:{
        type: String,
        required: true,
        trim: true
    }
})

module.exports = new mongoose.model("User", userSchema);