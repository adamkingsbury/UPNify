import React from "react";
import { CustomNode } from "./CustomNode";

export function UPNActorNode(props: any) {
  return (
    <CustomNode
      {...props}
      styles={() => ({
        background: "#8e24aa",
        border: "2px solid #6a1b9a",
        borderRadius: "50%",
        color: "#fff",
        width: 80,
        height: 80
      })}
    />
  );
}
