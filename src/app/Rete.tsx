
"use client";

import React, { useEffect, useRef, useState } from 'react';
import { createEditor, loadDiagram, arrangeNodes, arrangeNodesVertical, arrangeNodesAnimated } from '../rete/customization';
import '../common.css';
import '../customization/background.css';
import './rete.css';

export default function Rete({ diagram }: { diagram?: any }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<any>(null);
  const [isArranging, setIsArranging] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const initializeEditor = async () => {
      try {
        // Create the editor first
        const { editor, area, arrange, destroy } = await createEditor(containerRef.current!);
        editorRef.current = { editor, area, arrange, destroy };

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

  // Keyboard shortcuts for auto-arrangement
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ctrl/Cmd + Shift + A for horizontal arrangement
      if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'A') {
        event.preventDefault();
        handleArrangeNodes('animated-horizontal');
      }
      // Ctrl/Cmd + Shift + V for vertical arrangement
      else if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'V') {
        event.preventDefault();
        handleArrangeNodes('animated-vertical');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isArranging]);

  // Function to handle auto-arrangement
  const handleArrangeNodes = async (type: 'horizontal' | 'vertical' | 'animated-horizontal' | 'animated-vertical' = 'horizontal') => {
    if (!editorRef.current) return;
    
    setIsArranging(true);
    try {
      switch (type) {
        case 'vertical':
          await arrangeNodesVertical(
            editorRef.current.arrange, 
            editorRef.current.area, 
            editorRef.current.editor
          );
          break;
        case 'animated-horizontal':
          await arrangeNodesAnimated(
            editorRef.current.arrange, 
            editorRef.current.area, 
            editorRef.current.editor,
            false
          );
          break;
        case 'animated-vertical':
          await arrangeNodesAnimated(
            editorRef.current.arrange, 
            editorRef.current.area, 
            editorRef.current.editor,
            true
          );
          break;
        default:
          await arrangeNodes(
            editorRef.current.arrange, 
            editorRef.current.area, 
            editorRef.current.editor
          );
      }
    } catch (error) {
      console.error('Failed to arrange nodes:', error);
    } finally {
      setIsArranging(false);
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Keyboard shortcuts help */}
      <div style={{
        position: 'absolute',
        top: '16px',
        left: '16px',
        zIndex: 1000,
        padding: '8px 12px',
        backgroundColor: 'rgba(0,0,0,0.8)',
        color: 'white',
        borderRadius: '6px',
        fontSize: '12px',
        fontFamily: 'monospace',
        lineHeight: '1.4'
      }}>
        <div>⌨️ Shortcuts:</div>
        <div>Ctrl+Shift+A: Arrange Horizontal</div>
        <div>Ctrl+Shift+V: Arrange Vertical</div>
      </div>

      {/* Auto-arrange buttons */}
      <div style={{
        position: 'absolute',
        top: '16px',
        right: '16px',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        {/* First row - Basic arrangement */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => handleArrangeNodes('horizontal')}
            disabled={isArranging}
            style={{
              padding: '8px 16px',
              backgroundColor: '#5C6BC0',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: isArranging ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              opacity: isArranging ? 0.7 : 1,
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              if (!isArranging) {
                e.currentTarget.style.backgroundColor = '#3F51B5';
              }
            }}
            onMouseLeave={(e) => {
              if (!isArranging) {
                e.currentTarget.style.backgroundColor = '#5C6BC0';
              }
            }}
          >
            {isArranging ? 'Arranging...' : '↔️ Horizontal'}
          </button>
          
          <button
            onClick={() => handleArrangeNodes('vertical')}
            disabled={isArranging}
            style={{
              padding: '8px 16px',
              backgroundColor: '#66BB6A',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: isArranging ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              opacity: isArranging ? 0.7 : 1,
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              if (!isArranging) {
                e.currentTarget.style.backgroundColor = '#4CAF50';
              }
            }}
            onMouseLeave={(e) => {
              if (!isArranging) {
                e.currentTarget.style.backgroundColor = '#66BB6A';
              }
            }}
          >
            {isArranging ? 'Arranging...' : '↕️ Vertical'}
          </button>
        </div>
        
        {/* Second row - Animated arrangement */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => handleArrangeNodes('animated-horizontal')}
            disabled={isArranging}
            style={{
              padding: '8px 16px',
              backgroundColor: '#FF9800',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: isArranging ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              opacity: isArranging ? 0.7 : 1,
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              if (!isArranging) {
                e.currentTarget.style.backgroundColor = '#F57C00';
              }
            }}
            onMouseLeave={(e) => {
              if (!isArranging) {
                e.currentTarget.style.backgroundColor = '#FF9800';
              }
            }}
          >
            {isArranging ? 'Animating...' : '✨ Animated H'}
          </button>
          
          <button
            onClick={() => handleArrangeNodes('animated-vertical')}
            disabled={isArranging}
            style={{
              padding: '8px 16px',
              backgroundColor: '#9C27B0',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: isArranging ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              opacity: isArranging ? 0.7 : 1,
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              if (!isArranging) {
                e.currentTarget.style.backgroundColor = '#7B1FA2';
              }
            }}
            onMouseLeave={(e) => {
              if (!isArranging) {
                e.currentTarget.style.backgroundColor = '#9C27B0';
              }
            }}
          >
            {isArranging ? 'Animating...' : '✨ Animated V'}
          </button>
        </div>
      </div>
      
      <div ref={containerRef} className="rete" style={{ width: '100%', height: '100%' }} />
    </div>
  );
}
