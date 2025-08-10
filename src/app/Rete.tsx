
"use client";

import React, { useEffect, useRef } from 'react';
import { createEditor, loadDiagram } from '../rete/customization';
import '../common.css';
import '../customization/background.css';
import './rete.css';

export default function Rete({ diagram }: { diagram?: any }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const initializeEditor = async () => {
      try {
        // Create the editor first
        const { editor, area, destroy } = await createEditor(containerRef.current!);
        editorRef.current = { editor, area, destroy };

        // Load diagram data if provided
        if (diagram) {
          await loadDiagram(editor, area, diagram);
        }
      } catch (error) {
        console.error('Failed to initialize Rete editor:', error);
      }
    };

    initializeEditor();

    // Cleanup function
    return () => {
      if (editorRef.current) {
        editorRef.current.destroy();
        editorRef.current = null;
      }
    };
  }, []);

  // Effect to update diagram when it changes
  useEffect(() => {
    if (editorRef.current && diagram) {
      loadDiagram(editorRef.current.editor, editorRef.current.area, diagram);
    }
  }, [diagram]);

  return <div ref={containerRef} className="rete"></div>;
}
