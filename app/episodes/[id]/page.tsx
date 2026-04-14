import { getEpisode } from "@/lib/redis";
import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EpisodePage({ params }: Props) {
  const { id } = await params;
  const episode = await getEpisode(id);

  if (!episode) {
    notFound();
  }

  return (
    <div className="container">
      <div style={{ padding: 'var(--space-2xl) 0', maxWidth: '800px', margin: '0 auto' }}>
        <Link href="/episodes" className="text-small text-muted" style={{ marginBottom: 'var(--space-lg)', display: 'inline-block' }}>
          ← Back to episodes
        </Link>

        {episode.image && (
          <div style={{ width: '100%', aspectRatio: '16/9', backgroundColor: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: 'var(--space-xl)' }}>
            <img 
              src={episode.image} 
              alt={episode.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        )}

        <p className="text-small text-muted" style={{ marginBottom: 'var(--space-sm)' }}>
          {format(new Date(episode.publishedAt), 'MMMM d, yyyy')}
        </p>
        
        <h1 style={{ marginBottom: 'var(--space-lg)' }}>{episode.title}</h1>
        
        <p className="text-muted" style={{ marginBottom: 'var(--space-xl)', fontSize: '1.125rem' }}>
          {episode.description}
        </p>

        {episode.transistorEmbedId ? (
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <iframe
              src={`https://player.transistor.fm/${episode.transistorEmbedId}`}
              style={{ width: '100%', height: '180px', border: 'none', borderRadius: 'var(--radius-md)' }}
              allow="autoplay"
            />
          </div>
        ) : episode.audioUrl ? (
          <audio controls style={{ width: '100%', marginBottom: 'var(--space-xl)' }}>
            <source src={episode.audioUrl} type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
        ) : (
          <p className="text-muted">Audio coming soon.</p>
        )}
      </div>
    </div>
  );
}