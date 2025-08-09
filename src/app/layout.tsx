import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "UPNify | SaaS Webapp",
  description: "UPNify - Unified Productivity & Networking Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <header style={{
          width: '100%',
          padding: '1.5rem 0',
          background: '#18181b',
          color: '#fff',
          textAlign: 'center',
          fontWeight: 700,
          fontSize: '2rem',
          letterSpacing: '0.05em',
        }}>
          UPNify
          <nav style={{ marginTop: '0.5rem', fontSize: '1rem', fontWeight: 400 }}>
            <a href="/" style={{ color: '#fff', margin: '0 1rem', textDecoration: 'none' }}>Home</a>
            <a href="#features" style={{ color: '#fff', margin: '0 1rem', textDecoration: 'none' }}>Features</a>
            <a href="#dashboard" style={{ color: '#fff', margin: '0 1rem', textDecoration: 'none' }}>Dashboard</a>
            <a href="#login" style={{ color: '#fff', margin: '0 1rem', textDecoration: 'none' }}>Login</a>
          </nav>
        </header>
        <div style={{ minHeight: '80vh' }}>{children}</div>
        <footer style={{
          width: '100%',
          padding: '1rem 0',
          background: '#18181b',
          color: '#fff',
          textAlign: 'center',
          fontSize: '0.9rem',
        }}>
          © {new Date().getFullYear()} UPNify. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
