// Renders studio spice photography when available, or a spotlighted wooden
// spice bowl illustration styled to match the mahogany/ivory cards seamlessly.
export default function SpiceArt({
  p,
  color = '#C8421E',
  form = 'powder',
  variant = 'dark',
}) {
  const imgSrc = p?.image;
  const spiceColor = p?.color || color;
  const spiceForm = p?.form || form;
  const spiceId = p?.id || '';

  if (imgSrc) {
    return (
      <img
        src={imgSrc}
        alt={p?.name || 'Sri Lankan spice'}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    );
  }

  const bg =
    variant === 'light'
      ? 'radial-gradient(circle at 50% 42%, #FAF4EB 0%, #EFE4D3 100%)'
      : 'radial-gradient(circle at 50% 42%, #4B1717 0%, #260909 100%)';

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 240 190" width="100%" height="100%">
        <defs>
          <radialGradient id={`mound-${spiceId || spiceForm}`} cx="42%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.28" />
            <stop offset="50%" stopColor={spiceColor} stopOpacity="1" />
            <stop offset="100%" stopColor="#1D0B06" stopOpacity="0.88" />
          </radialGradient>
          <linearGradient id={`bowl-${spiceId || spiceForm}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7A4928" />
            <stop offset="55%" stopColor="#4A2713" />
            <stop offset="100%" stopColor="#261107" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="120" cy="148" rx="68" ry="15" fill="#000" fillOpacity="0.35" />

        {/* Spice mound inside wooden bowl */}
        {spiceForm === 'star' ? (
          <g fill={spiceColor} stroke="#2A120A" strokeWidth="1.5">
            {[
              [100, 82, 0],
              [136, 80, 25],
              [118, 66, 48],
              [84, 96, 15],
              [148, 96, -20],
            ].map(([cx, cy, rot], idx) => (
              <g key={idx} transform={`translate(${cx},${cy}) rotate(${rot})`}>
                <polygon points="0,-17 5,-5 17,-4 7,4 11,16 0,9 -11,16 -7,4 -17,-4 -5,-5" />
                <circle cx="0" cy="0" r="2.5" fill="#D59A5E" />
              </g>
            ))}
          </g>
        ) : spiceForm === 'pods' ? (
          <g>
            {[
              [92, 88, -28],
              [114, 72, 12],
              [138, 86, 34],
              [104, 94, 48],
              [128, 76, -15],
              [120, 96, 5],
            ].map(([cx, cy, rot], idx) => (
              <ellipse
                key={idx}
                cx={cx}
                cy={cy}
                rx="8"
                ry="14"
                transform={`rotate(${rot} ${cx} ${cy})`}
                fill={idx % 2 === 0 ? '#7E9A4B' : '#96B35D'}
                stroke="#3A4C1E"
                strokeWidth="1.2"
              />
            ))}
          </g>
        ) : (
          <>
            <path
              d="M64 102 Q120 34 176 102 Z"
              fill={spiceColor}
            />
            <path
              d="M64 102 Q120 34 176 102 Z"
              fill={`url(#mound-${spiceId || spiceForm})`}
            />
            {/* Seed / grain texture dots */}
            <g fill="#FBF6EC" fillOpacity="0.28">
              <ellipse cx="110" cy="76" rx="2.8" ry="1.6" transform="rotate(20 110 76)" />
              <ellipse cx="128" cy="82" rx="2.8" ry="1.6" transform="rotate(-25 128 82)" />
              <ellipse cx="98" cy="90" rx="2.6" ry="1.5" transform="rotate(40 98 90)" />
              <ellipse cx="140" cy="92" rx="2.6" ry="1.5" transform="rotate(-15 140 92)" />
              <ellipse cx="120" cy="68" rx="2.2" ry="1.4" />
            </g>
          </>
        )}

        {/* Carved wooden bowl body */}
        <path
          d="M54 98 C54 138, 84 152, 120 152 C156 152, 186 138, 186 98 Z"
          fill={`url(#bowl-${spiceId || spiceForm})`}
        />
        <ellipse
          cx="120"
          cy="98"
          rx="66"
          ry="11"
          fill="none"
          stroke="#9B6740"
          strokeWidth="2.5"
        />

        {/* Scattered seeds/spices beside bowl */}
        <g fill={spiceColor}>
          <circle cx="54" cy="146" r="3" />
          <circle cx="66" cy="152" r="2.4" />
          <circle cx="176" cy="148" r="2.8" />
          <circle cx="186" cy="142" r="2.2" />
        </g>
      </svg>
    </div>
  );
}
