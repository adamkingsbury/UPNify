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

export default onboardingDiagram;