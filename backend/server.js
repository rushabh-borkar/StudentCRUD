const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const seedUsers = require("./config/seedUsers");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("Student CRUD REST API is Running"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));

const PORT = process.env.PORT || 5000;
async function startServer() {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI must be set in backend/.env");
    }
    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
        throw new Error("JWT_SECRET must be set to a random value of at least 32 characters");
    }
    await connectDB();
    await seedUsers();
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

if (require.main === module) {
    startServer().catch((error) => {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    });
}
module.exports = app;
