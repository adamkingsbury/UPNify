import React from "react";
import { CustomNode } from "./CustomNode";

export function UPNOutputNode(props: any) {
  return (
    <CustomNode
      {...props}
      styles={() => ({
        background: "#fbc02d",
        border: "2px solid #f9a825",
        borderRadius: "12px",
        color: "#000"
      })}
    />
  );
}
