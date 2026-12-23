import { useState } from "react";
import Login from "./pages/Login";
import Home from "./pages/Home";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return loggedIn ? (
    <Home onLogout={() => setLoggedIn(false)} />
  ) : (
    <Login onSuccess={() => setLoggedIn(true)} />
  );
}