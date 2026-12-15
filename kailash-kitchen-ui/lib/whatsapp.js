export const DEFAULT_WHATSAPP_NUMBER = '94773031664';

export function createWhatsAppUrl(phoneNumber, message) {
  const digits = String(phoneNumber || '').replace(/\D/g, '');
  const internationalNumber = digits.startsWith('0')
    ? `94${digits.slice(1)}`
    : digits;

  return `https://wa.me/${internationalNumber}?text=${encodeURIComponent(message)}`;
}
