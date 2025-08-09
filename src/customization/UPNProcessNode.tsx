
import React from "react";
import { CustomNode } from "./CustomNode";

export function UPNProcessNode(props: any) {
  // Extract attachment count and drilldown handler from props if provided
  const { data = {}, onDrilldown, onAttachmentClick } = props;
  const attachmentCount = data.attachments?.length || 0;

  return (
    <CustomNode
      {...props}
      styles={() => ({
        background: "#1976d2",
        border: "2px solid #1565c0",
        borderRadius: "16px",
        color: "#fff",
        position: "relative",
        padding: "16px 16px 32px 16px"
      })}
    >
      {/* Input areas */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <input
          type="text"
          placeholder="Activity (verb phrase)"
          value={data.activity || ""}
          style={{
            borderRadius: 6,
            border: "1px solid #1565c0",
            padding: "4px 8px",
            marginBottom: 4
          }}
          readOnly
        />
        <input
          type="text"
          placeholder="Resource (RACI)"
          value={data.resource || ""}
          style={{
            borderRadius: 6,
            border: "1px solid #1565c0",
            padding: "4px 8px",
            marginBottom: 4
          }}
          readOnly
        />
        <input
          type="text"
          placeholder="Additional Info"
          value={data.extra || ""}
          style={{
            borderRadius: 6,
            border: "1px solid #1565c0",
            padding: "4px 8px"
          }}
          readOnly
        />
      </div>

      {/* Drilldown visual */}
      <button
        title="Drill down"
        onClick={onDrilldown}
        style={{
          position: "absolute",
          right: 12,
          bottom: 8,
          background: "#fff",
          color: "#1976d2",
          border: "none",
          borderRadius: "50%",
          width: 28,
          height: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
          cursor: "pointer"
        }}
      >
        <span style={{ fontWeight: "bold", fontSize: 18 }}>↓</span>
      </button>

      {/* Attachments visual */}
      <button
        title="Attachments"
        onClick={onAttachmentClick}
        style={{
          position: "absolute",
          left: 12,
          bottom: 8,
          background: "#fff",
          color: "#1976d2",
          border: "none",
          borderRadius: "50%",
          width: 28,
          height: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
          cursor: "pointer"
        }}
      >
        <span role="img" aria-label="attachment" style={{ fontSize: 16 }}>📎</span>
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
