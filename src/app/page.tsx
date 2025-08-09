import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <section style={{ textAlign: 'center', margin: '3rem 0' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '0.03em' }}>
          Welcome to UPNify
        </h1>
        <p style={{ fontSize: '1.3rem', color: '#666', maxWidth: 600, margin: '0 auto' }}>
          UPNify is your unified productivity and networking platform. Organize, connect, and grow—all in one place.
        </p>
        <div style={{ marginTop: '2.5rem' }}>
          <a href="#signup" style={{
            background: '#18181b',
            color: '#fff',
            padding: '1rem 2.5rem',
            borderRadius: '2rem',
            fontWeight: 600,
            fontSize: '1.2rem',
            textDecoration: 'none',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
          }}>
            Get Started
          </a>
        </div>
      </section>
      <section id="features" style={{ maxWidth: 900, margin: '4rem auto', padding: '2rem', background: '#fafafa', borderRadius: '1.5rem', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1.5rem' }}>Features</h2>
        <ul style={{ textAlign: 'left', fontSize: '1.1rem', lineHeight: 1.7 }}>
          <li>Unified dashboard for productivity and networking</li>
          <li>Easy onboarding and user management</li>
          <li>Modern, responsive UI</li>
          <li>Secure authentication (coming soon)</li>
        </ul>
      </section>
      <section id="dashboard" style={{ textAlign: 'center', margin: '4rem 0' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Dashboard (Coming Soon)</h2>
        <p style={{ color: '#888' }}>Sign up or log in to access your personalized dashboard.</p>
      </section>
    </main>
  );
}
