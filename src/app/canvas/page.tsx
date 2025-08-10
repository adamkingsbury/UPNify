import React from "react";
import AuthenticatedLayout from "../authenticated-layout";
import Rete from "../Rete";

// Mock onboarding process flow diagram data
const onboardingDiagram = {
  id: 1,
  name: "Onboarding Flow",
  updated: "2025-08-08",
  reviewers: ["Jane Doe", "John Smith"],
  nodes: [
    {
      id: "start",
      type: "UPNInputNode",
      label: "Start Onboarding",
      position: { x: 100, y: 200 }
    },
    {
      id: "paperwork",
      type: "UPNProcessNode",
      activity: "Send onboarding documents",
      who: [
        {
          name: "HR Team",
          uuid: "hr-001",
          position: 1,
          responsible: false,
          accountable: true,
          support: false,
          consulted: false,
          informed: false
        },
        {
          name: "Legal Team",
          uuid: "legal-001",
          position: 2,
          responsible: false,
          accountable: false,
          support: true,
          consulted: false,
          informed: false
        }
      ],
      extra: "Due within 2 days",
      systems: [
        { name: "HRIS System", position: 1 },
        { name: "Document Management", position: 2 }
      ],
      attachments: [{ name: "Welcome Pack.pdf" }],
      position: { x: 350, y: 200 },
      drilldown: true
    },
    {
      id: "it-setup",
      type: "UPNProcessNode",
      activity: "Provision accounts & hardware",
      who: [
        {
          name: "IT Team",
          uuid: "it-001",
          position: 1,
          responsible: true,
          accountable: false,
          support: false,
          consulted: false,
          informed: false
        },
        {
          name: "Security Team",
          uuid: "sec-001",
          position: 2,
          responsible: false,
          accountable: false,
          support: false,
          consulted: true,
          informed: false
        }
      ],
      extra: "Laptop, Email, Slack",
      systems: [
        { name: "Active Directory", position: 1 },
        { name: "Asset Management", position: 2 },
        { name: "Email System", position: 3 }
      ],
      attachments: [{ name: "IT Checklist.docx" }],
      position: { x: 600, y: 200 }
    },
    {
      id: "orientation",
      type: "UPNProcessNode",
      activity: "Schedule orientation session",
      who: [
        {
          name: "Hiring Manager",
          uuid: "mgr-001",
          position: 1,
          responsible: true,
          accountable: false,
          support: false,
          consulted: false,
          informed: false
        },
        {
          name: "HR Team",
          uuid: "hr-001",
          position: 2,
          responsible: false,
          accountable: false,
          support: true,
          consulted: false,
          informed: false
        }
      ],
      extra: "First week",
      systems: [
        { name: "Learning Management System", position: 1 },
        { name: "Calendar System", position: 2 }
      ],
      attachments: [],
      position: { x: 850, y: 200 }
    },
    {
      id: "end",
      type: "UPNOutputNode",
      label: "Onboarding Complete",
      position: { x: 1100, y: 200 }
    }
  ],
  connections: [
    { from: "start", to: "paperwork", label: "Offer accepted" },
    { from: "paperwork", to: "it-setup", label: "Paperwork done" },
    { from: "it-setup", to: "orientation", label: "IT ready" },
    { from: "orientation", to: "end", label: "Orientation done" }
  ]
};


export default function CanvasEditorPage() {
  // In a real app, fetch diagram data by ID and mode
  const user = { name: "Jane Doe", avatarUrl: undefined };
  // For now, always edit mode. Later, use router/query for view/edit
  return (
    <AuthenticatedLayout user={user}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>{onboardingDiagram.name}</h1>
          <span style={{ color: '#888', fontSize: '1rem' }}>Last updated: {onboardingDiagram.updated}</span>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '1rem' }}>
            <button style={{ padding: '0.5rem 1.5rem', borderRadius: 8, background: '#18181b', color: '#fff', border: 'none', fontWeight: 600 }}>
              Save
            </button>
            <button style={{ padding: '0.5rem 1.5rem', borderRadius: 8, background: '#ececec', color: '#18181b', border: 'none', fontWeight: 600 }}>
              View
            </button>
          </div>
        </div>
        {/* Reviewers */}
        <div style={{ marginBottom: '1rem', color: '#666', fontSize: '1rem' }}>
          <strong>Reviewers:</strong> {onboardingDiagram.reviewers.join(', ')}
        </div>
        {/* Rete.js Canvas Area */}
        <div style={{
          background: '#fff',
          borderRadius: 12,
          minHeight: 480,
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{ width: '100%', height: 400 }}>
            {/* Rete editor with diagram data */}
            <Rete diagram={onboardingDiagram} />
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
