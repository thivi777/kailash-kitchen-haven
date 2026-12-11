import './globals.css';
import { Playfair_Display, DM_Sans } from 'next/font/google';

const display = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--f-display',
});
const body = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--f-body',
});

export const metadata = {
  title: 'Admin Portal - KAILASH - HOMEMADE FOODS & POWDERS',
  description:
    'Manage authentic powder products, live customer orders, WhatsApp alerts, and store diagnostics.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
