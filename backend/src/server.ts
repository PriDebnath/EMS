import http from "http";
import { env } from "./utils/load-env"; // should be at top
import app from "./app";
import { connectDB } from "./database/connection";

async function startServer() {
  const { PORT } = env;

  await connectDB();

   const httpServer = http.createServer(app);

  httpServer.listen(PORT || 8000, () => {
    console.log(`🟩 Express + Socket.IO running on port ${PORT}`);
  });
}

startServer();