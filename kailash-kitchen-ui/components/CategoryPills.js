import Link from 'next/link';
import { CATS } from '@/lib/data';

export default function CategoryPills({ active, scrollable = true }) {
  return (
    <div className={'pills' + (scrollable ? ' pills-scroll' : '')}>
      <Link className={'pill' + (!active ? ' on' : '')} href="/shop">
        All
      </Link>
      {CATS.map((c) => (
        <Link
          key={c}
          className={'pill' + (c === active ? ' on' : '')}
          href={`/shop?cat=${encodeURIComponent(c)}`}
        >
          {c}
        </Link>
      ))}
    </div>
  );
}
