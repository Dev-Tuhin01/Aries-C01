import { BrowserRouter, Routes, Route } from "react-router-dom";
import JoinProject from "./pages/JoinPage";
import EditorPage from "./pages/EditorPage";
import { UserProvider } from "./context/UserContext";

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<JoinProject />} />
          <Route path="/editor/:projectId" element={<EditorPage />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}