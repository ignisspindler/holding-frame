import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="container">
      <div style={{ padding: 'var(--space-2xl) 0' }}>
        <h1 style={{ marginBottom: 'var(--space-lg)' }}>Admin Dashboard</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-lg)' }}>
          <Link href="/admin/episodes" className="card" style={{ textDecoration: 'none' }}>
            <h3 style={{ marginBottom: 'var(--space-sm)' }}>Episodes</h3>
            <p className="text-muted text-small">Add, edit, or remove podcast episodes</p>
          </Link>
          
          <Link href="/admin/books" className="card" style={{ textDecoration: 'none' }}>
            <h3 style={{ marginBottom: 'var(--space-sm)' }}>Books</h3>
            <p className="text-muted text-small">Manage book recommendations</p>
          </Link>
          
          <div className="card">
            <h3 style={{ marginBottom: 'var(--space-sm)' }}>Subscribers</h3>
            <p className="text-muted text-small">View email list (coming soon)</p>
          </div>
          
          <div className="card">
            <h3 style={{ marginBottom: 'var(--space-sm)' }}>Settings</h3>
            <p className="text-muted text-small">Site configuration (coming soon)</p>
          </div>
        </div>
      </div>
    </div>
  );
}