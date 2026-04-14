import TwitterFeed from "@/components/TwitterFeed";

export default function AboutPage() {
  return (
    <div className="container">
      <div style={{ padding: 'var(--space-2xl) 0', maxWidth: '800px', margin: '0 auto' }}>
        <img 
          src="/holding-frame-cover-v3.png" 
          alt="Holding Frame" 
          style={{ maxWidth: '400px', width: '100%', height: 'auto', margin: '0 auto var(--space-xl)', display: 'block' }} 
        />
        <h1 style={{ marginBottom: 'var(--space-lg)', textAlign: 'center' }}>About Holding Frame</h1>
        
        <section style={{ marginBottom: 'var(--space-2xl)' }}>
          <h2 style={{ marginBottom: 'var(--space-md)' }}>The Manifesto</h2>
          <div style={{ color: 'var(--color-text-muted)', fontStyle: 'italic', lineHeight: 1.8 }}>
            <p style={{ marginBottom: 'var(--space-md)' }}>
              We live in a time of accelerated speech and collapsing meaning.
              Technology speaks faster than wisdom. Institutions demand trust they no longer earn.
              Ideologies compete to flatten reality into slogans.
            </p>
            <p style={{ marginBottom: 'var(--space-md)' }}>
              And men are told—explicitly and implicitly—that restraint is weakness, 
              clarity is aggression, and responsibility is suspect.
            </p>
            <p style={{ marginBottom: 'var(--space-md)' }}>
              We reject that framing.
            </p>
            <p style={{ marginBottom: 'var(--space-md)' }}>
              We begin with Logos: speech precedes structure. Meaning precedes force.
              If words are sloppy, lives fracture downstream—families first, then communities, then systems.
              We speak carefully, not timidly.
            </p>
            <p>
              This is a practice, not a performance.
            </p>
          </div>
        </section>

        <section style={{ marginBottom: 'var(--space-2xl)' }}>
          <h2 style={{ marginBottom: 'var(--space-md)' }}>The Host</h2>
          <div className="card">
            <h3 style={{ marginBottom: 'var(--space-md)' }}>Rev. Eugene Geis, Ph.D.</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-md)' }}>
              Former nuclear physicist. Ordained minister. Two PhDs. Twenty years of meditation practice.
            </p>
            <p style={{ color: 'var(--color-text-muted)' }}>
              A practitioner who did the inner work and the outer work — and now bridges them.
              Learned the "business language" the hard way after transitioning from academia to industry.
              Now teaching what he had to figure out alone.
            </p>
          </div>
        </section>

        <section>
          <h2 style={{ marginBottom: 'var(--space-md)' }}>The Practice</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-md)' }}>
            <div className="card">
              <h4 style={{ marginBottom: 'var(--space-sm)' }}>Health</h4>
              <p className="text-muted text-small">We pursue health because weakness lies.</p>
            </div>
            <div className="card">
              <h4 style={{ marginBottom: 'var(--space-sm)' }}>Wealth</h4>
              <p className="text-muted text-small">We pursue wealth because dependency corrupts speech.</p>
            </div>
            <div className="card">
              <h4 style={{ marginBottom: 'var(--space-sm)' }}>Skill</h4>
              <p className="text-muted text-small">We pursue skill because competence grounds confidence.</p>
            </div>
            <div className="card">
              <h4 style={{ marginBottom: 'var(--space-sm)' }}>Family</h4>
              <p className="text-muted text-small">We pursue family because nothing real survives without love made concrete.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 style={{ marginBottom: 'var(--space-md)' }}>Follow Along</h2>
          <TwitterFeed />
        </section>
      </div>
    </div>
  );
}