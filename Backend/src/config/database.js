const mongoose = require("mongoose");

async function connectToDB(params) {
    try {
        mongoose.connect(process.env.MONGODB_URI);
        console.log("DATABSE CONNECTION SUCCESSFULL: ✅");
    } catch (error) {
        console.log("DATABSE CONNECTION FAILED: ❌", error);
    }
}

module.exports = connectToDB;