import dotenv from "dotenv";
dotenv.config();

import http from "http";
import { Server } from "socket.io";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { setupSocket } from "./socket/Editor.socket.js";

connectDB();

const server = http.createServer(app);
const port = process.env.PORT || 5000;

const io = new Server(server, {
  cors: { origin: "*" }
});

setupSocket(io);

server.listen(port, () => console.log("Server running on 5000"));