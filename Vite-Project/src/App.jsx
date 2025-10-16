
import React, { useState, useEffect } from "react";
import Routing from "./Component/Routing";
import "./App.css";

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);

  // Load user from localStorage on page load
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("currentUser")) || null;
    setCurrentUser(storedUser);
  }, []);

  return (
    <Routing currentUser={currentUser} setCurrentUser={setCurrentUser} />
  );
}

