import React from "react";
import { ClassicPreset } from "rete";

// Custom Control Classes
export class UPNProcessControl extends ClassicPreset.Control {
  constructor(
    public activity: string,
    public who: any[] = [],
    public systems: any[] = [],
    public extra?: string,
    public attachments?: any[],
    public onDrilldown?: () => void,
    public onAttachmentClick?: () => void
  ) {
    super();
  }
}

export class UPNInputControl extends ClassicPreset.Control {
  constructor(public label: string) {
    super();
  }
}

export class UPNOutputControl extends ClassicPreset.Control {
  constructor(public label: string) {
    super();
  }
}

export class UPNActorControl extends ClassicPreset.Control {
  constructor(public label: string) {
    super();
  }
}

// Custom Control Components
export function UPNProcessComponent(props: { data: UPNProcessControl }) {
  const { data } = props;
  const attachmentCount = data.attachments?.length || 0;

  // Sort who and systems by position
  const whoList = (data.who || []).sort((a: any, b: any) => (a.position || 0) - (b.position || 0));
  const systemsList = (data.systems || []).sort((a: any, b: any) => (a.position || 0) - (b.position || 0));

  // Helper function to get RASCI assignment for a person
  const getRasciAssignment = (person: any) => {
    if (person.responsible) return "R";
    if (person.accountable) return "A";
    if (person.support) return "S";
    if (person.consulted) return "C";
    if (person.informed) return "I";
    return "";
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #7986CB 0%, #9FA8DA 100%)",
        border: "2px solid #5C6BC0",
        borderRadius: "8px",
        color: "#000",
        position: "relative",
        padding: "16px",
        minWidth: "300px",
        maxWidth: "320px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        pointerEvents: "auto",
        width: "100%",
        height: "100%",
        boxSizing: "border-box"
      }}
    >
      {/* What Section */}
      <div style={{ marginBottom: "16px" }}>
        <div style={{
          fontSize: "15px",
          fontWeight: "700",
          marginBottom: "6px",
          color: "#000",
          letterSpacing: "0.5px"
        }}>
          What:
        </div>
        <div style={{
          fontSize: "13px",
          lineHeight: "1.4",
          color: "#000",
          textAlign: "left"
        }}>
          {data.activity}
        </div>
        {data.extra && (
          <div style={{
            fontSize: "11px",
            lineHeight: "1.3",
            color: "#2C3E50",
            textAlign: "left",
            marginTop: "6px",
            fontStyle: "italic",
            background: "rgba(255,255,255,0.2)",
            padding: "4px 8px",
            borderRadius: "4px"
          }}>
            {data.extra}
          </div>
        )}
      </div>

      {/* Who Section */}
      <div style={{ marginBottom: "16px" }}>
        <div style={{
          fontSize: "15px",
          fontWeight: "700",
          marginBottom: "6px",
          color: "#000",
          letterSpacing: "0.5px"
        }}>
          Who:
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {whoList.map((person: any, index: number) => {
            const rasciAssignment = getRasciAssignment(person);
            return (
              <span
                key={person.uuid || index}
                style={{
                  background: "#5C6BC0",
                  color: "#fff",
                  padding: "4px 10px",
                  borderRadius: "16px",
                  fontSize: "12px",
                  fontWeight: "600",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.2)"
                }}
              >
                {person.name}
                {rasciAssignment && (
                  <span style={{
                    background: "#3F51B5",
                    borderRadius: "50%",
                    width: "18px",
                    height: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "10px",
                    fontWeight: "bold",
                    border: "1px solid rgba(255,255,255,0.3)"
                  }}>
                    {rasciAssignment}
                  </span>
                )}
              </span>
            );
          })}
        </div>
      </div>

      {/* Systems Section */}
      <div style={{ marginBottom: "12px" }}>
        <div style={{
          fontSize: "15px",
          fontWeight: "700",
          marginBottom: "6px",
          color: "#000",
          letterSpacing: "0.5px"
        }}>
          Systems:
        </div>
        <div style={{
          fontSize: "13px",
          color: "#000",
          lineHeight: "1.4"
        }}>
          {systemsList.map((system: any, index: number) => 
            typeof system === 'string' ? system : system.name
          ).join(", ")}
        </div>
      </div>

      {/* Drilldown button */}
      <button
        title="Drill down"
        onClick={(e) => {
          e.stopPropagation();
          data.onDrilldown?.();
        }}
        style={{
          position: "absolute",
          right: 12,
          bottom: 12,
          background: "#fff",
          color: "#5C6BC0",
          border: "2px solid #5C6BC0",
          borderRadius: "50%",
          width: 28,
          height: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          cursor: "pointer",
          transition: "all 0.2s ease"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#5C6BC0";
          e.currentTarget.style.color = "#fff";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#fff";
          e.currentTarget.style.color = "#5C6BC0";
        }}
      >
        <span style={{ fontWeight: "bold", fontSize: 14 }}>↓</span>
      </button>

      {/* Attachments button */}
      <button
        title="Attachments"
        onClick={(e) => {
          e.stopPropagation();
          data.onAttachmentClick?.();
        }}
        style={{
          position: "absolute",
          left: 12,
          bottom: 12,
          background: "#fff",
          color: "#5C6BC0",
          border: "2px solid #5C6BC0",
          borderRadius: "50%",
          width: 28,
          height: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          cursor: "pointer",
          transition: "all 0.2s ease"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#5C6BC0";
          e.currentTarget.style.color = "#fff";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#fff";
          e.currentTarget.style.color = "#5C6BC0";
        }}
      >
        <span role="img" aria-label="attachment" style={{ fontSize: 12 }}>📎</span>
        {attachmentCount > 0 && (
          <span style={{
            position: "absolute",
            top: -8,
            right: -8,
            background: "#f44336",
            color: "#fff",
            borderRadius: "50%",
            fontSize: 9,
            width: 18,
            height: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid #fff",
            fontWeight: "bold"
          }}>{attachmentCount}</span>
        )}
      </button>
    </div>
  );
}

export function UPNInputComponent(props: { data: UPNInputControl }) {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #81C784 0%, #A5D6A7 100%)",
        border: "2px solid #66BB6A",
        borderRadius: "8px",
        padding: "12px 16px",
        color: "#000",
        fontSize: "14px",
        fontWeight: "600",
        textAlign: "center",
        minWidth: "140px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        letterSpacing: "0.3px",
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      {props.data.label}
    </div>
  );
}

export function UPNOutputComponent(props: { data: UPNOutputControl }) {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #FFB74D 0%, #FFCC80 100%)",
        border: "2px solid #FFA726",
        borderRadius: "8px",
        padding: "12px 16px",
        color: "#000",
        fontSize: "14px",
        fontWeight: "600",
        textAlign: "center",
        minWidth: "140px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        letterSpacing: "0.3px",
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      {props.data.label}
    </div>
  );
}

export function UPNActorComponent(props: { data: UPNActorControl }) {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #F06292 0%, #F8BBD9 100%)",
        border: "2px solid #EC407A",
        borderRadius: "8px",
        padding: "12px 16px",
        color: "#000",
        fontSize: "14px",
        fontWeight: "600",
        textAlign: "center",
        minWidth: "140px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        letterSpacing: "0.3px",
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      {props.data.label}
    </div>
  );
}
