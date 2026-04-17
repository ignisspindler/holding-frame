import { Tweet } from "react-tweet";

const TWEET_IDS = [
  "1981456717272539372",
  "2033842744607613264",
];

export default function TwitterFeed() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
      {TWEET_IDS.map((id) => (
        <div key={id} style={{ flex: '1 1 340px', maxWidth: '500px' }}>
          <Tweet id={id} />
        </div>
      ))}
    </div>
  );
}
