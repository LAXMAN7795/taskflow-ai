import "dotenv/config";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import app from "./app.js";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Task from "./models/Task.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    console.log("User model loaded:", User.modelName);
    console.log("Task model loaded:", Task.modelName);

    app.listen(PORT, () => {
      console.log(`TaskFlow AI server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();