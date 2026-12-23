import { useState } from "react";
import Logo from "../components/Logo";
import Art from "../components/Art";

export default function Login({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const clear = () => {
    setEmail("");
    setPassword("");
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim() === "admin" && password === "admin123") {
      onSuccess();
    } else {
      setError("Login yoki parol noto'g'ri");
    }
  };

  return (
    <div className="page">
      <div className="left">
        <div className="box">
          <Logo onClick={clear} />
          <button className="back" type="button" onClick={clear}>← Back to Home</button>
          <form className="card" onSubmit={handleSubmit}>
            <h1>Welcome Back</h1>
            <p className="muted">Enter your credentials to access your account</p>

            <label htmlFor="email">Email</label>
            <input id="email" type="text" placeholder="name@example.com" required
              value={email} onChange={(e) => setEmail(e.target.value)} />

            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="••••••••" required
              value={password} onChange={(e) => setPassword(e.target.value)} />

            {error && <p className="error" role="alert">{error}</p>}

            <button className="btn" type="submit">Login</button>
            <p className="muted center">Don't have an account? <a href="#">Sign up</a></p>
          </form>
        </div>
      </div>
      <div className="right">
        <Art />
        <h2>Start Your Journey</h2>
        <p className="muted">Join thousands of creators sharing their stories on Blogify</p>
      </div>
    </div>
  );
}