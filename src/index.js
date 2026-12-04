import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { connectToMongoDB } from "./config/db.js";

async function startServer() {
  try {
    // Connect to MongoDB before accepting requests.
    await connectToMongoDB();

    const app = createApp();

     app.listen(env.port, () => {
      console.log(
        `WashPro API listening on http://localhost:${env.port} (${env.nodeEnv})`,
      );
    });

    // Close the HTTP server and MongoDB connection cleanly.
    
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
