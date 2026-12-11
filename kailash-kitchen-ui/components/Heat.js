export default function Heat({ level, showLabel = false }) {
  const text =
    level >= 4 ? 'Fiery' : level === 3 ? 'Medium' : 'Mild';
  return (
    <span className="heat" aria-label={`Heat level ${level} out of 5 (${text})`}>
      <span>Heat</span>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={'d' + (i <= level ? ' on' : '')} />
      ))}
      {showLabel && <span>({level}/5 · {text})</span>}
    </span>
  );
}
