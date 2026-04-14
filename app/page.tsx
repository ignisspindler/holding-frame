import Link from "next/link";
import { getAllEpisodes } from "@/lib/redis";

export default async function Home() {
  const episodes = await getAllEpisodes();
  const recentEpisodes = episodes.slice(0, 3);

  return (
    <div className="container">
      {/* Hero Section */}
      <section style={{ padding: 'var(--space-3xl) 0', textAlign: 'center' }}>
        <img 
          src="/holding-frame-cover-v2.png" 
          alt="Holding Frame Podcast Cover" 
          style={{ maxWidth: '500px', width: '100%', height: 'auto', margin: '0 auto var(--space-xl)' }} 
        />
        <h1 style={{ marginBottom: 'var(--space-lg)', display: 'none' }}>
          A Practice, Not a Performance
        </h1>
        <p style={{ maxWidth: '600px', margin: '0 auto var(--space-xl)', fontSize: '1.125rem', color: 'var(--color-text-muted)' }}>
          Technology speaks faster than wisdom. Institutions demand trust they no longer earn. 
          We begin with Logos: speech precedes structure, meaning precedes force.
        </p>
        
        {/* Email Capture */}
        <div style={{ maxWidth: '400px', margin: '0 auto var(--space-xl)' }}>
          <form style={{ display: 'flex', gap: 'var(--space-sm)' }}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-primary">
              Join
            </button>
          </form>
          <p className="text-small text-muted" style={{ marginTop: 'var(--space-sm)' }}>
            Weekly clarity, not noise.
          </p>
        </div>

        <Link href="/episodes" className="btn btn-secondary">
          Listen to Episodes
        </Link>
      </section>

      {/* Recent Episodes */}
      <section style={{ padding: 'var(--space-2xl) 0', borderTop: '1px solid var(--color-border)' }}>
        <h2 style={{ marginBottom: 'var(--space-lg)' }}>Recent Episodes</h2>
        
        {episodes.length === 0 ? (
          <p className="text-muted">No episodes yet. Coming soon.</p>
        ) : (
          <div style={{ display: 'grid', gap: 'var(--space-md)' }}>
            {episodes.map((episode) => (
              <article key={episode.id} className="card">
                <h3 style={{ marginBottom: 'var(--space-sm)' }}>
                  <Link href={`/episodes/${episode.id}`} style={{ color: 'var(--color-cream)' }}>
                    {episode.title}
                  </Link>
                </h3>
                <p className="text-muted text-small">{episode.description}</p>
              </article>
            ))}
          </div>
        )}
        
        <div style={{ marginTop: 'var(--space-lg)' }}>
          <Link href="/episodes" className="text-small">View all episodes →</Link>
        </div>
      </section>

      {/* Manifesto Excerpt */}
      <section style={{ padding: 'var(--space-2xl) 0', borderTop: '1px solid var(--color-border)' }}>
        <h2 style={{ marginBottom: 'var(--space-lg)' }}>The Core</h2>
        <blockquote style={{ maxWidth: '700px', margin: '0 auto', fontStyle: 'italic', color: 'var(--color-text-muted)' }}>
          <p style={{ marginBottom: 'var(--space-md)' }}>
            We hold frame. That means maintaining coherence under pressure — in marriage, 
            in parenting, in business, in conflict, in a world that profits from your dysregulation.
          </p>
          <p>
            We pursue health because weakness lies. We pursue wealth because dependency corrupts speech. 
            We pursue skill because competence grounds confidence. We pursue family because nothing real 
            survives without love made concrete.
          </p>
        </blockquote>
        <div style={{ marginTop: 'var(--space-lg)' }}>
          <Link href="/about" className="text-small">Read the full manifesto →</Link>
        </div>
      </section>
    </div>
  );
}