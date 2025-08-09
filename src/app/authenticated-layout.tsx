import React from "react";

interface AuthenticatedLayoutProps {
  children: React.ReactNode;
  user?: { name: string; avatarUrl?: string };
}

export default function AuthenticatedLayout({ children, user }: AuthenticatedLayoutProps) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f6fa' }}>
      {/* Sidebar */}
      <aside style={{
        width: 240,
        background: '#18181b',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        padding: '2rem 1rem',
        boxShadow: '2px 0 8px rgba(0,0,0,0.04)',
      }}>
        <div style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '2rem', letterSpacing: '0.04em' }}>
          UPNify
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <a href="/dashboard" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600 }}>Dashboard</a>
          <a href="/canvas" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600 }}>Canvas</a>
          <a href="/settings" style={{ color: '#fff', textDecoration: 'none', fontWeight: 600 }}>Settings</a>
        </nav>
        <div style={{ flex: 1 }} />
        <a href="/logout" style={{ color: '#fff', textDecoration: 'none', fontWeight: 400, marginTop: '2rem' }}>Logout</a>
      </aside>
      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top bar */}
        <header style={{
          height: 64,
          background: '#fff',
          borderBottom: '1px solid #ececec',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          padding: '0 2rem',
        }}>
          {user && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {user.avatarUrl && (
                <img src={user.avatarUrl} alt={user.name} style={{ width: 36, height: 36, borderRadius: '50%' }} />
              )}
              <span style={{ fontWeight: 600 }}>{user.name}</span>
            </div>
          )}
        </header>
        <main style={{ flex: 1, padding: '2rem', background: '#f5f6fa' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
