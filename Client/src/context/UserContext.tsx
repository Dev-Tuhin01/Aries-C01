import { createContext, useContext, useState } from "react";

const Context = createContext<any>(null);

export const UserProvider = ({ children }: any) => {
  const [username, setUsername] = useState("");
  const [projectId, setProjectId] = useState("");

  return (
    <Context.Provider value={{ username, projectId, setUsername, setProjectId }}>
      {children}
    </Context.Provider>
  );
};

export const useUser = () => useContext(Context);