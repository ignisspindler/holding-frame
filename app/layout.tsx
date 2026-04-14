import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

// Using system fonts for reliability - Google Fonts will work in production
const headingFont = "'Playfair Display', Georgia, 'Times New Roman', serif";
const bodyFont = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

export const metadata: Metadata = {
  title: "Holding Frame | A Practice, Not a Performance",
  description: "Clarify your speech. Order your life. Hold frame under pressure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col" style={{ fontFamily: bodyFont }}>
        <header className="border-b border-[var(--color-border)]">
          <nav className="container" style={{ padding: 'var(--space-lg) var(--space-lg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', textDecoration: 'none' }}>
                <img src="/holding-frame-cover-v1.png" alt="Holding Frame Logo" style={{ height: '60px', width: 'auto' }} />
                <span style={{ fontFamily: headingFont, fontSize: '1.5rem', color: 'var(--color-cream)' }}>HOLDING FRAME</span>
              </Link>
              <div style={{ display: 'flex', gap: 'var(--space-lg)', alignItems: 'center' }}>
                <Link href="/episodes" className="nav-link">Episodes</Link>
                <Link href="/books" className="nav-link">Books</Link>
                <Link href="/about" className="nav-link">About</Link>
                <Link href="/contact" className="nav-link">Contact</Link>
              </div>
            </div>
          </nav>
        </header>
        
        <main className="flex-1">
          {children}
        </main>
        
        <footer className="border-t border-[var(--color-border)]" style={{ padding: 'var(--space-xl) 0' }}>
          <div className="container text-center text-muted text-small">
            <p>© {new Date().getFullYear()} Holding Frame. This is a practice, not a performance.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}