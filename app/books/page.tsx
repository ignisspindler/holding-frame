import { getAllBooks } from "@/lib/redis";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function BooksPage() {
  const books = await getAllBooks();

  return (
    <div className="container">
      <div style={{ padding: 'var(--space-2xl) 0' }}>
        <h1 style={{ marginBottom: 'var(--space-lg)' }}>Reading List</h1>
        <p className="text-muted mb-xl">
          Books that shape the discipline. Curated recommendations for those pursuing clarity.
        </p>

        {books.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
            <h3 style={{ marginBottom: 'var(--space-md)' }}>No recommendations yet</h3>
            <p className="text-muted">Coming soon — the first reading list.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-lg)' }}>
            {books.map((book) => (
              <article key={book.id} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                {book.thumbnail && (
                  <div style={{ width: '100%', aspectRatio: '2/3', backgroundColor: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: 'var(--space-md)' }}>
                    <img 
                      src={book.thumbnail} 
                      alt={book.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                )}
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.125rem', marginBottom: 'var(--space-xs)' }}>
                    {book.title}
                  </h3>
                  <p className="text-small text-muted" style={{ marginBottom: 'var(--space-md)' }}>
                    {book.author}
                  </p>
                  <p className="text-muted text-small">
                    {book.description}
                  </p>
                </div>
                {book.link && (
                  <div style={{ marginTop: 'var(--space-md)' }}>
                    <a 
                      href={book.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      style={{ width: '100%', textAlign: 'center' }}
                    >
                      View →
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}