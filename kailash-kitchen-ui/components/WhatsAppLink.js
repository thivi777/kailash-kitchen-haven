'use client';
import { useCart } from './CartProvider';
import { createWhatsAppUrl } from '@/lib/whatsapp';

export default function WhatsAppLink({
  message,
  children,
  className,
  style,
  ...props
}) {
  const { whatsappNumber } = useCart();

  return (
    <a
      href={createWhatsAppUrl(whatsappNumber, message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      style={style}
      {...props}
    >
      {children}
    </a>
  );
}
