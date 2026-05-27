import { useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";
import * as Y from "yjs";
import { MonacoBinding } from "y-monaco";
import { Awareness } from "y-protocols/awareness";
import { io, Socket } from "socket.io-client";
import { useUser } from "../context/UserContext";

export default function EditorPage() {
  const { projectId } = useParams();
  const { username } = useUser();

  const socketRef = useRef<Socket | null>(null);
  const docRef = useRef<Y.Doc | null>(null);
  const yTextRef = useRef<Y.Text | null>(null);
  const awarenessRef = useRef<Awareness | null>(null);

  useEffect(() => {
    if (!projectId || !username) return;

    console.log("🚀 Starting editor");

    const socket = io("http://localhost:5000");
    socketRef.current = socket;

    const ydoc = new Y.Doc();
    const yText = ydoc.getText("monaco");

    const awareness = new Awareness(ydoc);
    awareness.setLocalStateField("user", {
      name: username,
      color: "#" + Math.floor(Math.random() * 16777215).toString(16)
    });

    docRef.current = ydoc;
    yTextRef.current = yText;
    awarenessRef.current = awareness;

    // 🔥 Load initial document
    socket.on("load-document", (data) => {
      console.log("✅ load-document received");

      try {
        if (data && data.length > 0) {
          Y.applyUpdate(ydoc, new Uint8Array(data));
        }
      } catch (err) {
        console.error("Initial load failed:", err);
      }
    });

    // 🔥 Receive updates
    socket.on("update", (update) => {
      try {
        const decoded = new Uint8Array(update);
        Y.applyUpdate(ydoc, decoded);
      } catch (err) {
        console.error("Update decode failed:", err);
      }
    });

    // 🔥 Emit AFTER connect
    socket.on("connect", () => {
      console.log("🟢 Connected → joining");

      socket.emit("join-file", {
        fileId: projectId,
        username
      });
    });

    // 🔥 Send updates (ENCODED)
    ydoc.on("update", (update) => {
      const encoded = Array.from(update); // ✅ critical fix
      socket.emit("update", encoded);
    });

    return () => {
      socket.disconnect();
      ydoc.destroy();
    };
  }, [projectId, username]);

  const handleMount = (editor: any) => {
    if (!docRef.current || !yTextRef.current || !awarenessRef.current) return;

    new MonacoBinding(
      yTextRef.current,
      editor.getModel(),
      new Set([editor]),
      awarenessRef.current
    );
  };

  return (
    <div style={{ height: "100vh" }}>
      <div style={{ padding: 10, background: "#111", color: "#fff" }}>
        Project: {projectId} | User: {username}
      </div>

      <Editor
        height="90vh"
        defaultLanguage="javascript"
        defaultValue="// Start coding..."
        theme="vs-dark"
        onMount={handleMount}
      />
    </div>
  );
}