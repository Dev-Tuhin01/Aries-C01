import { Server } from "socket.io";
import * as Y from "yjs";
import File from "../model/File.js";

const docs: Record<string, Y.Doc> = {};

export const setupSocket = (io: Server) => {
  io.on("connection", (socket) => {
    console.log("🟢 Client connected:", socket.id);

    socket.on("join-file", async ({ fileId, username }) => {
      console.log("🔥 JOIN RECEIVED:", fileId, username);

      socket.join(fileId);

      if (!docs[fileId]) {
        docs[fileId] = new Y.Doc();

        try {
          const file = await File.findById(fileId);

          if (file?.content) {
            const update = Uint8Array.from(
              Buffer.from(file.content, "base64")
            );
            Y.applyUpdate(docs[fileId], update);
          }
        } catch {
          console.log("⚠️ DB load issue");
        }
      }

      const state = Y.encodeStateAsUpdate(docs[fileId]);

      socket.emit("load-document", new Uint8Array(state));

      // 🔥 FIXED UPDATE HANDLER
      socket.on("update", async (update) => {
        try {
          const decoded = new Uint8Array(update);

          Y.applyUpdate(docs[fileId], decoded);

          socket.to(fileId).emit("update", update);

          const encoded = Buffer.from(
            Y.encodeStateAsUpdate(docs[fileId])
          ).toString("base64");

          await File.findByIdAndUpdate(fileId, {
            content: encoded
          });

        } catch (err) {
          console.log("Update error:", err);
        }
      });
    });
  });
};