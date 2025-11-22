import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Photo Natur',
  description: 'Curated nature photography gallery',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="header">
            <h1>Photo Natur</h1>
            <p className="subtitle">A calm, curated nature photography gallery</p>
          </header>
          <main>{children}</main>
          <footer className="footer">? {new Date().getFullYear()} Photo Natur</footer>
        </div>
      </body>
    </html>
  );
}
