
import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>
      <p>Welcome, {user.displayName || user.email}</p>
      <p>Email: {user.email}</p>
      <p>UID: {user.uid}</p>
      <p>Provider: {user.providerData?.[0]?.providerId}</p>
    </div>
  );
}
