"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/admin");
    } else {
      setError("Invalid password");
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div style={{ maxWidth: '400px', margin: '100px auto', textAlign: 'center' }}>
        <h1 style={{ marginBottom: 'var(--space-lg)' }}>Admin</h1>
        <p className="text-muted mb-xl">Enter your password to access the admin panel.</p>
        
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            style={{ marginBottom: 'var(--space-md)' }}
          />
          {error && <p className="text-small" style={{ color: '#e74c3c', marginBottom: 'var(--space-md)' }}>{error}</p>}
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? "Checking..." : "Enter"}
          </button>
        </form>

        <div style={{ marginTop: 'var(--space-xl)' }}>
          <Link href="/" className="text-small text-muted">← Back to site</Link>
        </div>
      </div>
    </div>
  );
}