import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SweetBite – Online Cake Ordering',
  description: 'Browse, customize, and order delicious cakes online.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="header">
            <a href="/" className="logo">🍰 SweetBite</a>
            <nav className="nav">
              <a href="/cakes">Cakes</a>
              <a href="/cart">Cart</a>
              <a href="/admin">Admin</a>
            </nav>
          </header>
          <main className="main">{children}</main>
          <footer className="footer">© {new Date().getFullYear()} SweetBite</footer>
        </div>
      </body>
    </html>
  );
}
