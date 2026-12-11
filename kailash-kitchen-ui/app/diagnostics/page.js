import Link from 'next/link';

export default function DiagnosticsPage() {
  return (
    <div className="wrap">
      <div className="crumb">
        <Link href="/">Home</Link> / <span>System diagnostics</span>
      </div>
      <span className="eyebrow">Private Admin Tool</span>
      <h1>System diagnostics</h1>
      <p className="sub">
        Detailed system health and request logs are available only to authorized
        store staff.
      </p>
    </div>
  );
}
