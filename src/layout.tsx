import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Laura Sofía Guerrero Ante | Product Designer',
  description: 'Portfolio of Laura Sofía Guerrero Ante — Product Designer, UX Researcher, UI Designer, and Front-End Developer.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
