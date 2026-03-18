const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            unique: [true, "username is already taken"],
            required: true
        },
        email: {
            type: String,
            unique: [true, "Account is already exist with this email"],
            required: true
        },
        password: {
            type: String,
            required: true
        }
    },{
        timestamps: true
    }
)

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;