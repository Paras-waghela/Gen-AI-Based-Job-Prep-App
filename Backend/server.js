require("dotenv").config();
const app = require('./src/app');
const connectToDB = require("./src/config/database.js");

const PORT = process.env.PORT || 8000;

connectToDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is up and Running On http://localhost:${PORT}`)
        })
    })
    .catch((err) => {
        console.error("❌ MongoDB Connection Failed", err);
        process.exit(1);  
    });