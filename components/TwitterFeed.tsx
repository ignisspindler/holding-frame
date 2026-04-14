"use client";

import { useEffect } from "react";

export default function TwitterFeed() {
  useEffect(() => {
    // Load Twitter widget script
    const script = document.createElement("script");
    script.src = "https://platform.twitter.com/widgets.js";
    script.async = true;
    script.charSet = "utf-8";
    document.body.appendChild(script);
  }, []);

  return (
    <div className="card" style={{ maxWidth: '400px' }}>
      <a 
        className="twitter-timeline" 
        href="https://twitter.com/Holding_frame?ref_src=twsrc%5Etfw"
        data-theme="dark"
        style={{ color: 'var(--color-sage)' }}
      >
        Tweets by @Holding_frame
      </a>
    </div>
  );
}