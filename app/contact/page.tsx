export default function ContactPage() {
  return (
    <div className="container">
      <div style={{ padding: 'var(--space-2xl) 0', maxWidth: '600px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: 'var(--space-lg)' }}>Get in Touch</h1>
        <p className="text-muted mb-xl">
          Questions, feedback, or inquiry about working together. Reach out.
        </p>

        <form className="card">
          <div style={{ marginBottom: 'var(--space-md)' }}>
            <label htmlFor="name" style={{ display: 'block', marginBottom: 'var(--space-xs)', fontSize: '0.875rem' }}>
              Name
            </label>
            <input type="text" id="name" name="name" placeholder="Your name" required />
          </div>

          <div style={{ marginBottom: 'var(--space-md)' }}>
            <label htmlFor="email" style={{ display: 'block', marginBottom: 'var(--space-xs)', fontSize: '0.875rem' }}>
              Email
            </label>
            <input type="email" id="email" name="email" placeholder="your@email.com" required />
          </div>

          <div style={{ marginBottom: 'var(--space-md)' }}>
            <label htmlFor="message" style={{ display: 'block', marginBottom: 'var(--space-xs)', fontSize: '0.875rem' }}>
              Message
            </label>
            <textarea 
              id="message" 
              name="message" 
              rows={6} 
              placeholder="What's on your mind?" 
              required 
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Send Message
          </button>
        </form>

        <div style={{ marginTop: 'var(--space-xl)', textAlign: 'center' }}>
          <p className="text-small text-muted">
            Or email directly: <a href="mailto:eugene@holdingframepodcast.com">eugene@holdingframepodcast.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}