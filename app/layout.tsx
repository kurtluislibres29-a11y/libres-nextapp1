import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'LIBRES NextApp',
  description: 'Continuation Activity Project',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Top Frame */}
        <div className="frame-top"></div>

        {/* Header */}
        <header className="header">
          <div className="header-left">
            <h1>LIBRES NEXT APP</h1>
            <p>Continuation Activity Project</p>
          </div>
          <nav className="header-right">
            <Link href="/" className="nav-link">Home</Link>
            <Link href="/login" className="nav-link">Login</Link>
            <Link href="/signup" className="nav-link">Signup</Link>
          </nav>
        </header>

        {/* Dark bar under header */}
        <div className="header-bar"></div>

        {/* Page Content */}
        <main>{children}</main>

        {/* Footer above bottom frame */}
        <footer className="footer">© 2026 Libres- NextApp1</footer>

        {/* Bottom Frame */}
        <div className="frame-bottom"></div>
      </body>
    </html>
  );
}
