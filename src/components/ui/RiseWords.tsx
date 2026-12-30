/**
 * Words that rise into place one after another once a parent has data-seen
 * (`.rise` in globals.css). Plain CSS, so the browser can animate it without
 * running script on every frame.
 */
export default function RiseWords({ text, start = 0, className = '' }: { text: string; start?: number; className?: string }) {
  return text.split(' ').map((word, i) => (
    <span key={i} className={`rise relative inline-flex overflow-hidden ${className}`}>
      <span style={{ '--i': start + i } as React.CSSProperties}>{word}</span>
    </span>
  ));
}
