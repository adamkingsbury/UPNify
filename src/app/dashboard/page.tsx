import React from "react";
import AuthenticatedLayout from "../authenticated-layout";

// Mock data for demonstration
const libraries = [
  { id: 1, name: "Design Patterns", description: "A collection of reusable design patterns." },
  { id: 2, name: "UI Components", description: "Reusable UI components for UPNify." },
];

const reviews = [
  { id: 1, title: "Review: Data Flow Diagram", due: "2025-08-12" },
  { id: 2, title: "Review: Auth Module", due: "2025-08-15" },
];

const recentDiagrams = [
  { id: 1, name: "Onboarding Flow", updated: "2025-08-08" },
  { id: 2, name: "API Architecture", updated: "2025-08-07" },
];

export default function DashboardPage() {
  // In a real app, fetch user, libraries, reviews, and diagrams from API
  const user = { name: "Jane Doe", avatarUrl: undefined };
  return (
    <AuthenticatedLayout user={user}>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2rem' }}>Dashboard</h1>
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        {/* Libraries Section */}
        <section style={{ flex: 1, minWidth: 320, background: '#fff', borderRadius: 12, padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1rem' }}>Your Libraries</h2>
          {libraries.length === 0 ? (
            <p>No libraries yet.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {libraries.map(lib => (
                <li key={lib.id} style={{ marginBottom: '1rem' }}>
                  <div style={{ fontWeight: 600 }}>{lib.name}</div>
                  <div style={{ color: '#666', fontSize: '0.95rem' }}>{lib.description}</div>
                </li>
              ))}
            </ul>
          )}
        </section>
        {/* Reviews Section */}
        <section style={{ flex: 1, minWidth: 320, background: '#fff', borderRadius: 12, padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1rem' }}>Reviews To Perform</h2>
          {reviews.length === 0 ? (
            <p>No reviews assigned.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {reviews.map(review => (
                <li key={review.id} style={{ marginBottom: '1rem' }}>
                  <div style={{ fontWeight: 600 }}>{review.title}</div>
                  <div style={{ color: '#888', fontSize: '0.95rem' }}>Due: {review.due}</div>
                </li>
              ))}
            </ul>
          )}
        </section>
        {/* Recent Diagrams Section */}
        <section style={{ flex: 1, minWidth: 320, background: '#fff', borderRadius: 12, padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1rem' }}>Recent Diagrams</h2>
          {recentDiagrams.length === 0 ? (
            <p>No recent diagrams.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {recentDiagrams.map(diagram => (
                <li key={diagram.id} style={{ marginBottom: '1rem' }}>
                  <div style={{ fontWeight: 600 }}>{diagram.name}</div>
                  <div style={{ color: '#888', fontSize: '0.95rem' }}>Last updated: {diagram.updated}</div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </AuthenticatedLayout>
  );
}
