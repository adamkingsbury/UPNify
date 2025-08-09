import React from "react";
import { CustomNode } from "./CustomNode";

export function UPNInputNode(props: any) {
  return (
    <CustomNode
      {...props}
      styles={() => ({
        background: "#43a047",
        border: "2px solid #2e7d32",
        borderRadius: "12px",
        color: "#fff"
      })}
    />
  );
}
