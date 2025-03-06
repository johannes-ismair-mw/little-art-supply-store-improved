import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Little Art Supply Store',
  description:
    'A cozy haven for creatives, offering a wide range of high-quality art supplies to inspire your next masterpiece.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
