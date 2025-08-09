
"use client";

import React from 'react';
import { useRete } from 'rete-react-plugin';
import { createEditor } from '../rete';
import '../common.css';
import '../customization/background.css';
import './rete.css';

export default function Rete({ createEditor: customCreateEditor, diagram }: { createEditor?: any, diagram?: any }) {
  // Wrap the createEditor to inject the diagram if provided
  const createWithDiagram = React.useCallback(
    (container: HTMLElement) => {
      if (customCreateEditor) {
        // Try to pass diagram if supported
        return customCreateEditor.length > 1 ? customCreateEditor(container, diagram) : customCreateEditor(container);
      }
      return createEditor.length > 1 ? createEditor(container, diagram) : createEditor(container);
    },
    [customCreateEditor, diagram]
  );
  const [ref] = useRete(createWithDiagram);
  return <div ref={ref} className="rete"></div>;
}
