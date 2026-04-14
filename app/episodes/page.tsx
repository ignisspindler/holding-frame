import { getAllEpisodes } from "@/lib/redis";
import Link from "next/link";
import { format } from "date-fns";

export const dynamic = "force-dynamic";

export default async function EpisodesPage() {
  const episodes = await getAllEpisodes();

  return (
    <div className="container">
      <div style={{ padding: 'var(--space-2xl) 0' }}>
        <h1 style={{ marginBottom: 'var(--space-lg)' }}>Episodes</h1>
        <p className="text-muted mb-xl">
          Conversations on discipline, clarity, and holding frame under pressure.
        </p>

        {episodes.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
            <h3 style={{ marginBottom: 'var(--space-md)' }}>No episodes yet</h3>
            <p className="text-muted">The first episode is coming soon.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 'var(--space-lg)' }}>
            {episodes.map((episode) => (
              <article key={episode.id} className="card" style={{ display: 'flex', gap: 'var(--space-lg)', alignItems: 'flex-start' }}>
                {episode.image && (
                  <div style={{ width: '160px', height: '160px', flexShrink: 0, backgroundColor: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                    <img 
                      src={episode.image} 
                      alt={episode.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                )}
                <div style={{ flex: 1 }}>
                  <p className="text-small text-muted" style={{ marginBottom: 'var(--space-xs)' }}>
                    {format(new Date(episode.publishedAt), 'MMMM d, yyyy')}
                  </p>
                  <h3 style={{ marginBottom: 'var(--space-sm)' }}>
                    <Link href={`/episodes/${episode.id}`} style={{ color: 'var(--color-cream)' }}>
                      {episode.title}
                    </Link>
                  </h3>
                  <p className="text-muted" style={{ marginBottom: 'var(--space-md)' }}>
                    {episode.description}
                  </p>
                  <Link href={`/episodes/${episode.id}`} className="btn btn-secondary text-small">
                    Listen →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}