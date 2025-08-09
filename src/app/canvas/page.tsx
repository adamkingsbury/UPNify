import React from "react";
import AuthenticatedLayout from "../authenticated-layout";
import Rete from "../Rete";
import { createEditor as createUPNEditor } from '../../rete/customization';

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
      activity: "Receive offer acceptance",
      resource: "HR (Responsible)",
      extra: "",
      attachments: [],
      position: { x: 100, y: 200 }
    },
    {
      id: "paperwork",
      type: "UPNProcessNode",
      label: "Complete Paperwork",
      activity: "Send onboarding documents",
      resource: "HR (Accountable)",
      extra: "Due within 2 days",
      attachments: [{ name: "Welcome Pack.pdf" }],
      position: { x: 350, y: 200 },
      drilldown: true
    },
    {
      id: "it-setup",
      type: "UPNProcessNode",
      label: "IT Setup",
      activity: "Provision accounts & hardware",
      resource: "IT (Responsible)",
      extra: "Laptop, Email, Slack",
      attachments: [{ name: "IT Checklist.docx" }],
      position: { x: 600, y: 200 }
    },
    {
      id: "orientation",
      type: "UPNProcessNode",
      label: "Orientation",
      activity: "Schedule orientation session",
      resource: "Manager (Consulted)",
      extra: "First week",
      attachments: [],
      position: { x: 850, y: 200 }
    },
    {
      id: "end",
      type: "UPNOutputNode",
      label: "Onboarding Complete",
      activity: "",
      resource: "",
      extra: "",
      attachments: [],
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
            {/* Force UPN demo editor for this page */}
            <Rete createEditor={createUPNEditor} diagram={onboardingDiagram} />
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
