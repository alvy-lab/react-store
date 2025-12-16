
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, signInWithGoogle, signInWithGitHub } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (error) {
      setErr(error.message);
    }
  };

  const google = async () => {
    try {
      await signInWithGoogle();
      navigate("/dashboard");
    } catch (e) { setErr(e.message); }
  };

  const github = async () => {
    try {
      await signInWithGitHub();
      navigate("/dashboard");
    } catch (e) { setErr(e.message); }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div>
          <label>Email</label>
          <input value={email} onChange={(e)=>setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <button type="submit">Login</button>
      </form>
      <button onClick={google}>Sign in with Google</button>
      <button onClick={github}>Sign in with GitHub</button>
      {err && <p style={{color:"red"}}>{err}</p>}
      <p>Don't have an account? <Link to="/register">Register</Link></p>
    </div>
  );
}

