
import React from "react";
import { CustomNode } from "./CustomNode";

export function UPNProcessNode(props: any) {
  // Extract attachment count and drilldown handler from props if provided
  const { data = {}, onDrilldown, onAttachmentClick } = props;
  const attachmentCount = data.attachments?.length || 0;

  // Extract data based on the onboarding diagram structure
  const whatText = data.activity || "This is a significantly longer piece of text to see what happens to the process box sizing?";
  const whoList = (data.who || [
    {
      name: "Alice",
      uuid: "alice-001",
      position: 1,
      responsible: true,
      accountable: false,
      support: false,
      consulted: false,
      informed: false
    },
    {
      name: "Bob",
      uuid: "bob-001",
      position: 2,
      responsible: false,
      accountable: true,
      support: false,
      consulted: false,
      informed: false
    }
  ]).sort((a: any, b: any) => (a.position || 0) - (b.position || 0));
  
  const systemsList = (data.systems || [
    { name: "System A", position: 1 },
    { name: "System B", position: 2 }
  ]).sort((a: any, b: any) => (a.position || 0) - (b.position || 0));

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
    <CustomNode
      {...props}
      styles={() => ({
        background: "#7986CB",
        border: "2px solid #5C6BC0",
        borderRadius: "12px",
        color: "#000",
        position: "relative",
        padding: "12px",
        minWidth: "280px",
        maxWidth: "300px"
      })}
    >
      {/* What Section */}
      <div style={{ marginBottom: "12px" }}>
        <div style={{
          fontSize: "14px",
          fontWeight: "bold",
          marginBottom: "4px",
          color: "#000"
        }}>
          What:
        </div>
        <div style={{
          fontSize: "12px",
          lineHeight: "1.4",
          color: "#000",
          textAlign: "left"
        }}>
          {whatText}
        </div>
        {data.extra && (
          <div style={{
            fontSize: "11px",
            lineHeight: "1.3",
            color: "#444",
            textAlign: "left",
            marginTop: "4px",
            fontStyle: "italic"
          }}>
            {data.extra}
          </div>
        )}
      </div>

      {/* Who Section */}
      <div style={{ marginBottom: "12px" }}>
        <div style={{
          fontSize: "14px",
          fontWeight: "bold",
          marginBottom: "4px",
          color: "#000"
        }}>
          Who:
        </div>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {whoList.map((person: any, index: number) => {
            const rasciAssignment = getRasciAssignment(person);
            return (
              <span
                key={person.uuid || index}
                style={{
                  background: "#5C6BC0",
                  color: "#fff",
                  padding: "2px 8px",
                  borderRadius: "12px",
                  fontSize: "12px",
                  fontWeight: "500",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px"
                }}
              >
                {person.name}
                {rasciAssignment && (
                  <span style={{
                    background: "#3F51B5",
                    borderRadius: "50%",
                    width: "16px",
                    height: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "10px",
                    fontWeight: "bold"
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
      <div style={{ marginBottom: "8px" }}>
        <div style={{
          fontSize: "14px",
          fontWeight: "bold",
          marginBottom: "4px",
          color: "#000"
        }}>
          Systems:
        </div>
        <div style={{
          fontSize: "12px",
          color: "#000"
        }}>
          {systemsList.map((system: any, index: number) => 
            typeof system === 'string' ? system : system.name
          ).join(", ")}
        </div>
      </div>

      {/* Drilldown visual */}
      <button
        title="Drill down"
        onClick={onDrilldown}
        style={{
          position: "absolute",
          right: 8,
          bottom: 8,
          background: "#fff",
          color: "#5C6BC0",
          border: "none",
          borderRadius: "50%",
          width: 24,
          height: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
          cursor: "pointer"
        }}
      >
        <span style={{ fontWeight: "bold", fontSize: 16 }}>↓</span>
      </button>

      {/* Attachments visual */}
      <button
        title="Attachments"
        onClick={onAttachmentClick}
        style={{
          position: "absolute",
          left: 8,
          bottom: 8,
          background: "#fff",
          color: "#5C6BC0",
          border: "none",
          borderRadius: "50%",
          width: 24,
          height: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
          cursor: "pointer"
        }}
      >
        <span role="img" aria-label="attachment" style={{ fontSize: 14 }}>📎</span>
        {attachmentCount > 0 && (
          <span style={{
            position: "absolute",
            top: -6,
            right: -6,
            background: "#f44336",
            color: "#fff",
            borderRadius: "50%",
            fontSize: 10,
            width: 16,
            height: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>{attachmentCount}</span>
        )}
      </button>
    </CustomNode>
  );
}
