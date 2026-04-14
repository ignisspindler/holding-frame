"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface Episode {
  id: string;
  title: string;
  description: string;
  image?: string;
  audioUrl?: string;
  transistorEmbedId?: string;
  publishedAt: string;
  createdAt: number;
}

export default function AdminEpisodes() {
  const router = useRouter();
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    transistorEmbedId: "",
    publishedAt: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    fetchEpisodes();
  }, []);

  const fetchEpisodes = async () => {
    try {
      const res = await fetch("/api/admin/episodes");
      if (res.ok) {
        const data = await res.json();
        setEpisodes(data);
      }
    } catch (err) {
      console.error("Failed to fetch episodes:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch("/api/admin/episodes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setShowForm(false);
        setFormData({
          title: "",
          description: "",
          image: "",
          transistorEmbedId: "",
          publishedAt: new Date().toISOString().split("T")[0],
        });
        fetchEpisodes();
      }
    } catch (err) {
      console.error("Failed to add episode:", err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this episode?")) return;

    try {
      await fetch(`/api/admin/episodes?id=${id}`, { method: "DELETE" });
      fetchEpisodes();
    } catch (err) {
      console.error("Failed to delete:", err);
    }
  };

  return (
    <div className="container">
      <div style={{ padding: 'var(--space-2xl) 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
          <div>
            <a href="/admin" className="text-small text-muted" style={{ marginBottom: 'var(--space-sm)', display: 'block' }}>← Back to dashboard</a>
            <h1>Manage Episodes</h1>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
            {showForm ? "Cancel" : "+ Add Episode"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="card" style={{ marginBottom: 'var(--space-xl)' }}>
            <h3 style={{ marginBottom: 'var(--space-lg)' }}>Add New Episode</h3>
            
            <div style={{ marginBottom: 'var(--space-md)' }}>
              <label style={{ display: 'block', marginBottom: 'var(--space-xs)', fontSize: '0.875rem' }}>Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div style={{ marginBottom: 'var(--space-md)' }}>
              <label style={{ display: 'block', marginBottom: 'var(--space-xs)', fontSize: '0.875rem' }}>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                required
              />
            </div>

            <div style={{ marginBottom: 'var(--space-md)' }}>
              <label style={{ display: 'block', marginBottom: 'var(--space-xs)', fontSize: '0.875rem' }}>Image URL</label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                placeholder="https://..."
              />
            </div>

            <div style={{ marginBottom: 'var(--space-md)' }}>
              <label style={{ display: 'block', marginBottom: 'var(--space-xs)', fontSize: '0.875rem' }}>Transistor Embed ID</label>
              <input
                type="text"
                value={formData.transistorEmbedId}
                onChange={(e) => setFormData({ ...formData, transistorEmbedId: e.target.value })}
                placeholder="e.g., abc123 (from transistor.fm/abc123)"
              />
            </div>

            <div style={{ marginBottom: 'var(--space-lg)' }}>
              <label style={{ display: 'block', marginBottom: 'var(--space-xs)', fontSize: '0.875rem' }}>Publish Date</label>
              <input
                type="date"
                value={formData.publishedAt}
                onChange={(e) => setFormData({ ...formData, publishedAt: e.target.value })}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : "Save Episode"}
            </button>
          </form>
        )}

        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : episodes.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
            <p className="text-muted">No episodes yet. Click "+ Add Episode" to create the first one.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
            {episodes.map((episode) => (
              <div key={episode.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: 'var(--space-xs)' }}>{episode.title}</h4>
                  <p className="text-small text-muted">{episode.publishedAt}</p>
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                  <button onClick={() => router.push(`/episodes/${episode.id}`)} className="btn btn-secondary text-small">
                    View
                  </button>
                  <button onClick={() => handleDelete(episode.id)} className="btn" style={{ backgroundColor: '#e74c3c', color: 'white' }}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}