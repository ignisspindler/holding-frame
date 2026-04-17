import Link from "next/link";
import { getAllEpisodes } from "@/lib/redis";
import { format } from "date-fns";

export default async function Home() {
  const episodes = await getAllEpisodes();
  const recentEpisodes = episodes.slice(0, 3);

  return (
    <div className="container">

      {/* ── Hero: two-column — frame left, newsletter right ── */}
      <section className="hero-section">

        {/* Left: Rectangular frame composition */}
        <div>
          <div className="hero-frame">
            <div className="fc fc-tl" />
            <div className="fc fc-tr" />
            <div className="fc fc-bl" />
            <div className="fc fc-br" />

            <p style={{
              fontSize: '0.65rem',
              letterSpacing: '0.38em',
              color: 'var(--color-text-muted)',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-body)',
              marginBottom: 'var(--space-md)',
            }}>
              Rev. Eugene Geis, Ph.D.
            </p>

            <h1 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.5rem, 4.5vw, 4rem)',
              letterSpacing: '0.16em',
              fontWeight: 400,
              marginBottom: 'var(--space-sm)',
              lineHeight: 1.05,
              color: 'var(--color-cream)',
            }}>
              HOLDING<br />FRAME
            </h1>

            <div style={{
              width: '44px',
              height: '1px',
              background: 'var(--color-sage)',
              margin: '0 auto var(--space-md)',
            }} />

            <p style={{
              fontSize: '0.73rem',
              letterSpacing: '0.2em',
              color: 'var(--color-text-muted)',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-body)',
              marginBottom: 0,
            }}>
              A Practice, Not a Performance
            </p>
          </div>
        </div>

        {/* Right: Tagline + newsletter */}
        <div className="hero-right">
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: 0 }}>
            Technology speaks faster than wisdom. Institutions demand trust they no longer earn.
            We begin with Logos: speech precedes structure, meaning precedes force.
          </p>

          <div>
            <form style={{ display: 'flex', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }}>
              <input
                type="email"
                placeholder="Enter your email"
                style={{ flex: 1 }}
              />
              <button type="submit" className="btn btn-primary">
                Join
              </button>
            </form>
            <p className="text-small text-muted">Weekly clarity, not noise.</p>
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
            <Link href="/episodes" className="btn btn-secondary">
              Listen to Episodes
            </Link>
            <Link href="/about" className="btn btn-secondary">
              About the Host
            </Link>
          </div>
        </div>
      </section>

      {/* ── Recent Episodes — visible on desktop without scrolling ── */}
      <section style={{ padding: 'var(--space-lg) 0 var(--space-2xl)', borderTop: '1px solid var(--color-border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--space-md)' }}>
          <h2 style={{ fontSize: '1.5rem' }}>Latest Episodes</h2>
          <Link href="/episodes" className="text-small text-muted">
            All episodes →
          </Link>
        </div>

        {recentEpisodes.length === 0 ? (
          <div className="episodes-preview-grid">
            {[1, 2, 3].map((n) => (
              <div key={n} className="card" style={{ padding: 'var(--space-lg)', opacity: 0.5 }}>
                <div style={{ height: '0.85rem', background: 'var(--color-border)', borderRadius: '4px', marginBottom: 'var(--space-sm)', width: '70%' }} />
                <div style={{ height: '0.7rem', background: 'var(--color-border)', borderRadius: '4px', marginBottom: 'var(--space-xs)', width: '100%' }} />
                <div style={{ height: '0.7rem', background: 'var(--color-border)', borderRadius: '4px', width: '85%' }} />
              </div>
            ))}
          </div>
        ) : (
          <div className="episodes-preview-grid">
            {recentEpisodes.map((episode) => (
              <article key={episode.id} className="card" style={{ padding: 'var(--space-lg)', display: 'flex', flexDirection: 'column' }}>
                <p className="text-small" style={{ marginBottom: 'var(--space-xs)', color: 'var(--color-amber)' }}>
                  {format(new Date(episode.publishedAt), 'MMM d, yyyy')}
                </p>
                <h3 style={{ fontSize: '1rem', marginBottom: 'var(--space-sm)', flex: 1 }}>
                  <Link href={`/episodes/${episode.id}`} style={{ color: 'var(--color-cream)' }}>
                    {episode.title}
                  </Link>
                </h3>
                <p className="text-muted text-small" style={{
                  marginBottom: 'var(--space-md)',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                } as React.CSSProperties}>
                  {episode.description}
                </p>
                <Link href={`/episodes/${episode.id}`} className="text-small" style={{ color: 'var(--color-sage)' }}>
                  Listen →
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* ── Manifesto excerpt ── */}
      <section style={{ padding: 'var(--space-2xl) 0', borderTop: '1px solid var(--color-border)' }}>
        <h2 style={{ marginBottom: 'var(--space-lg)', fontSize: '1.5rem' }}>The Core</h2>
        <blockquote style={{ maxWidth: '700px', fontStyle: 'italic', color: 'var(--color-text-muted)', lineHeight: 1.9 }}>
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
