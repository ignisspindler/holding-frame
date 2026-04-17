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

        {/* ── Layered visual background: oak silhouette → sacred geometry ── */}
        <div className="bg-layer" aria-hidden="true">

          {/* Layer 1: Oak tree silhouette — AI-generated PNG, inverted white for dark bg */}
          <div className="bg-oak-wrapper">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/oak-silhouette.png" alt="" aria-hidden="true" />
          </div>

          {/* Layer 2a: Flower of Life + full Metatron's Cube (all 78 connecting lines) */}
          <div className="bg-geometry-primary">
            <svg viewBox="90 155 480 390" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#B3D6B5" strokeWidth="0.8">
              {/* ── Flower of Life — 19 circles (center + ring 1 + ring 2), r=60 ── */}
              <circle cx="330" cy="341" r="60"/>
              <circle cx="390" cy="341" r="60"/>
              <circle cx="360" cy="393" r="60"/>
              <circle cx="300" cy="393" r="60"/>
              <circle cx="270" cy="341" r="60"/>
              <circle cx="300" cy="289" r="60"/>
              <circle cx="360" cy="289" r="60"/>
              <circle cx="450" cy="341" r="60"/>
              <circle cx="420" cy="393" r="60"/>
              <circle cx="390" cy="445" r="60"/>
              <circle cx="330" cy="445" r="60"/>
              <circle cx="270" cy="445" r="60"/>
              <circle cx="240" cy="393" r="60"/>
              <circle cx="210" cy="341" r="60"/>
              <circle cx="240" cy="289" r="60"/>
              <circle cx="270" cy="237" r="60"/>
              <circle cx="330" cy="237" r="60"/>
              <circle cx="390" cy="237" r="60"/>
              <circle cx="420" cy="289" r="60"/>
              {/* Outer bounding circle */}
              <circle cx="330" cy="341" r="181"/>
              {/* ── Metatron's Cube — all C(13,2)=78 connections between the 13 Fruit-of-Life centers ── */}
              {/* P1=330,341  P2=390,341  P3=360,393  P4=300,393  P5=270,341  P6=300,289  P7=360,289 */}
              {/* P8=450,341  P9=390,445  P10=270,445 P11=210,341 P12=270,237 P13=390,237            */}
              <path strokeWidth="0.6" d="
                M330,341L390,341 M330,341L360,393 M330,341L300,393 M330,341L270,341
                M330,341L300,289 M330,341L360,289 M330,341L450,341 M330,341L390,445
                M330,341L270,445 M330,341L210,341 M330,341L270,237 M330,341L390,237
                M390,341L360,393 M390,341L300,393 M390,341L270,341 M390,341L300,289
                M390,341L360,289 M390,341L450,341 M390,341L390,445 M390,341L270,445
                M390,341L210,341 M390,341L270,237 M390,341L390,237
                M360,393L300,393 M360,393L270,341 M360,393L300,289 M360,393L360,289
                M360,393L450,341 M360,393L390,445 M360,393L270,445 M360,393L210,341
                M360,393L270,237 M360,393L390,237
                M300,393L270,341 M300,393L300,289 M300,393L360,289 M300,393L450,341
                M300,393L390,445 M300,393L270,445 M300,393L210,341 M300,393L270,237
                M300,393L390,237
                M270,341L300,289 M270,341L360,289 M270,341L450,341 M270,341L390,445
                M270,341L270,445 M270,341L210,341 M270,341L270,237 M270,341L390,237
                M300,289L360,289 M300,289L450,341 M300,289L390,445 M300,289L270,445
                M300,289L210,341 M300,289L270,237 M300,289L390,237
                M360,289L450,341 M360,289L390,445 M360,289L270,445 M360,289L210,341
                M360,289L270,237 M360,289L390,237
                M450,341L390,445 M450,341L270,445 M450,341L210,341 M450,341L270,237
                M450,341L390,237
                M390,445L270,445 M390,445L210,341 M390,445L270,237 M390,445L390,237
                M270,445L210,341 M270,445L270,237 M270,445L390,237
                M210,341L270,237 M210,341L390,237
                M270,237L390,237
              "/>
            </svg>
          </div>

          {/* Layer 2b: Merkaba / Star Tetrahedron — secondary sacred geometry, upper-right */}
          <div className="bg-geometry-secondary">
            <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#B3D6B5" strokeWidth="1">
              {/* Concentric circles */}
              <circle cx="250" cy="250" r="42"/>
              <circle cx="250" cy="250" r="84"/>
              <circle cx="250" cy="250" r="126"/>
              <circle cx="250" cy="250" r="168"/>
              <circle cx="250" cy="250" r="210"/>
              {/* Triangle pointing up (inscribed in r=210) */}
              <polygon points="250,40 431,355 69,355"/>
              {/* Triangle pointing down */}
              <polygon points="250,460 69,145 431,145"/>
              {/* Inner hexagram (r=126) */}
              <polygon points="250,124 360,187 360,313 250,376 140,313 140,187"/>
              {/* Outer hexagon (r=210) */}
              <polygon points="460,250 355,432 145,432 40,250 145,68 355,68"/>
              {/* Dodecagon inscribed at r=168 */}
              <polygon points="418,250 394,354 322,418 218,418 146,354 122,250 146,146 218,82 322,82 394,146"/>
              {/* Vesica piscis pair */}
              <circle cx="208" cy="250" r="84"/>
              <circle cx="292" cy="250" r="84"/>
            </svg>
          </div>

        </div>
        {/* ── End background layer ── */}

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