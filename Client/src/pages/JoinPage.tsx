import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function JoinProject() {
  const [username, setUsernameLocal] = useState("");
  const [projectId, setProjectIdLocal] = useState("");

  const { setUsername, setProjectId } = useUser();
  const navigate = useNavigate();

  // 🔹 Join existing project
  const handleJoin = () => {
    if (!username || !projectId) {
      alert("Enter username and project ID");
      return;
    }

    setUsername(username);
    setProjectId(projectId);

    navigate(`/editor/${projectId}`);
  };

  // 🔹 Create new project
  const handleCreate = async () => {
    if (!username) {
      alert("Enter username first");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/files", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: "Untitled",
          content: ""
        })
      });

      const data = await res.json();

      setUsername(username);
      setProjectId(data._id);

      navigate(`/editor/${data._id}`);
    } catch (err) {
      console.error("Create project failed:", err);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#0f172a",
        color: "white"
      }}
    >
      <div
        style={{
          padding: 30,
          borderRadius: 10,
          background: "#1e293b",
          width: 300
        }}
      >
        <h2 style={{ marginBottom: 20 }}>Join Project</h2>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsernameLocal(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        />

        <input
          placeholder="Project ID"
          value={projectId}
          onChange={(e) => setProjectIdLocal(e.target.value)}
          style={{ width: "100%", marginBottom: 20 }}
        />

        <button
          onClick={handleJoin}
          style={{ width: "100%", marginBottom: 10 }}
        >
          Join Project
        </button>

        <button onClick={handleCreate} style={{ width: "100%" }}>
          Create New Project
        </button>
      </div>
    </div>
  );
}