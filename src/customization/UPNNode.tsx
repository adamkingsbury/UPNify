import { type ClassicScheme, type RenderEmit, Presets } from "rete-react-plugin";
import styled, { css } from "styled-components";
import React, { useState, useCallback, useRef, useEffect } from "react";
import { $socketmargin, $socketsize } from "./vars";

const { RefSocket, RefControl } = Presets.classic;

type NodeExtraData = { width?: number; height?: number };

export const UPNNodeStyles = styled.div<
  NodeExtraData & { selected: boolean }
>`
  cursor: pointer;
  box-sizing: border-box;
  position: relative;
  user-select: none;
  
  /* Force dimensions to prevent resizing during arrangement */
  width: ${props => props.width || 300}px !important;
  height: ${props => props.height || 150}px !important;
  min-width: 200px !important;
  min-height: 100px !important;
  max-width: 800px !important;
  max-height: 600px !important;
  
  ${(props) =>
    props.selected &&
    css`
      .upn-control {
        box-shadow: 0 0 0 3px rgba(255, 0, 0, 0.3) !important;
      }
      
      .resize-handle {
        opacity: 1;
      }
    `}
  
  .upn-control {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden; /* Prevent content overflow */
  }
  
  .upn-input-socket {
    position: absolute;
    left: -${$socketsize / 2}px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
    width: ${$socketsize}px;
    height: ${$socketsize}px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .upn-output-socket {
    position: absolute;
    right: -${$socketsize / 2}px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
    width: ${$socketsize}px;
    height: ${$socketsize}px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  /* Resize handles */
  .resize-handle {
    position: absolute;
    background: #2563eb;
    border: 2px solid #fff;
    border-radius: 3px;
    opacity: 0;
    transition: opacity 0.2s ease;
    z-index: 1000;
    pointer-events: auto;
    
    &:hover {
      background: #1d4ed8;
      opacity: 1 !important;
    }
  }
  
  .resize-se {
    bottom: -4px;
    right: -4px;
    width: 12px;
    height: 12px;
    cursor: se-resize;
  }
  
  .resize-s {
    bottom: -4px;
    left: 50%;
    transform: translateX(-50%);
    width: 20px;
    height: 8px;
    cursor: s-resize;
  }
  
  .resize-e {
    right: -4px;
    top: 50%;
    transform: translateY(-50%);
    width: 8px;
    height: 20px;
    cursor: e-resize;
  }
  
  .resize-sw {
    bottom: -4px;
    left: -4px;
    width: 12px;
    height: 12px;
    cursor: sw-resize;
  }
  
  .resize-w {
    left: -4px;
    top: 50%;
    transform: translateY(-50%);
    width: 8px;
    height: 20px;
    cursor: w-resize;
  }
  
  .resize-nw {
    top: -4px;
    left: -4px;
    width: 12px;
    height: 12px;
    cursor: nw-resize;
  }
  
  .resize-n {
    top: -4px;
    left: 50%;
    transform: translateX(-50%);
    width: 20px;
    height: 8px;
    cursor: n-resize;
  }
  
  .resize-ne {
    top: -4px;
    right: -4px;
    width: 12px;
    height: 12px;
    cursor: ne-resize;
  }
`;

type Props<S extends ClassicScheme> = {
  data: S["Node"] & NodeExtraData;
  emit: RenderEmit<S>;
};

interface ResizeState {
  isResizing: boolean;
  direction: string;
  startX: number;
  startY: number;
  startWidth: number;
  startHeight: number;
}

export function UPNNode<Scheme extends ClassicScheme>(props: Props<Scheme>) {
  const inputs = Object.entries(props.data.inputs);
  const outputs = Object.entries(props.data.outputs);
  const controls = Object.entries(props.data.controls);
  const selected = props.data.selected || false;
  const { id } = props.data;
  
  const [resizeState, setResizeState] = useState<ResizeState | null>(null);
  const [liveDimensions, setLiveDimensions] = useState<{ width: number; height: number } | null>(null);
  const nodeRef = useRef<HTMLDivElement>(null);

  const handleResizeStart = useCallback((e: React.MouseEvent, direction: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Prevent Rete's node dragging by stopping all pointer events on the node
    if (nodeRef.current) {
      nodeRef.current.style.pointerEvents = 'none';
    }
    
    const currentWidth = props.data.width || 300;
    const currentHeight = props.data.height || 150;
    
    setResizeState({
      isResizing: true,
      direction,
      startX: e.clientX,
      startY: e.clientY,
      startWidth: currentWidth,
      startHeight: currentHeight,
    });
    
    // Add a temporary overlay to capture all mouse events during resize
    const overlay = document.createElement('div');
    overlay.id = 'resize-overlay';
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 10000;
      cursor: ${direction}-resize;
    `;
    document.body.appendChild(overlay);
  }, [props.data.width, props.data.height]);

  const handleResizeMove = useCallback((e: MouseEvent) => {
    if (!resizeState || !nodeRef.current) return;
    
    const deltaX = e.clientX - resizeState.startX;
    const deltaY = e.clientY - resizeState.startY;
    
    let newWidth = resizeState.startWidth;
    let newHeight = resizeState.startHeight;
    
    // Calculate new dimensions based on resize direction
    switch (resizeState.direction) {
      case 'se': // southeast - no position change needed
        newWidth = resizeState.startWidth + deltaX;
        newHeight = resizeState.startHeight + deltaY;
        break;
      case 's': // south - no position change needed
        newHeight = resizeState.startHeight + deltaY;
        break;
      case 'e': // east - no position change needed
        newWidth = resizeState.startWidth + deltaX;
        break;
      case 'sw': // southwest - adjust X position to keep right edge fixed
        newWidth = resizeState.startWidth - deltaX;
        newHeight = resizeState.startHeight + deltaY;
        break;
      case 'w': // west - adjust X position to keep right edge fixed
        newWidth = resizeState.startWidth - deltaX;
        break;
      case 'nw': // northwest - adjust both X and Y positions
        newWidth = resizeState.startWidth - deltaX;
        newHeight = resizeState.startHeight - deltaY;
        break;
      case 'n': // north - adjust Y position to keep bottom edge fixed
        newHeight = resizeState.startHeight - deltaY;
        break;
      case 'ne': // northeast - adjust Y position to keep bottom edge fixed
        newWidth = resizeState.startWidth + deltaX;
        newHeight = resizeState.startHeight - deltaY;
        break;
    }
    
    // Apply constraints
    const constrainedWidth = Math.max(200, Math.min(800, newWidth));
    const constrainedHeight = Math.max(100, Math.min(600, newHeight));
    
    // Update live dimensions for immediate visual feedback
    setLiveDimensions({ width: constrainedWidth, height: constrainedHeight });
    
    // Update the node data
    (props.data as any).width = constrainedWidth;
    (props.data as any).height = constrainedHeight;
    
    // Update the node data
    props.emit({
      type: 'noderesized' as any,
      data: {
        nodeId: id,
        size: { width: constrainedWidth, height: constrainedHeight }
      }
    } as any);
  }, [resizeState, id, props]);

  const handleResizeEnd = useCallback(() => {
    // Re-enable pointer events on the node
    if (nodeRef.current) {
      nodeRef.current.style.pointerEvents = '';
    }
    
    // Remove the overlay
    const overlay = document.getElementById('resize-overlay');
    if (overlay) {
      document.body.removeChild(overlay);
    }
    
    // Clear live dimensions to go back to using props data
    setLiveDimensions(null);
    setResizeState(null);
  }, []);

  // Add event listeners for mouse move and up when resizing
  useEffect(() => {
    if (resizeState?.isResizing) {
      document.addEventListener('mousemove', handleResizeMove);
      document.addEventListener('mouseup', handleResizeEnd);
      
      return () => {
        document.removeEventListener('mousemove', handleResizeMove);
        document.removeEventListener('mouseup', handleResizeEnd);
      };
    }
  }, [resizeState, handleResizeMove, handleResizeEnd]);

  // Sort by index
  inputs.sort((a, b) => {
    const ai = a[1]?.index || 0;
    const bi = b[1]?.index || 0;
    return ai - bi;
  });
  
  outputs.sort((a, b) => {
    const ai = a[1]?.index || 0;
    const bi = b[1]?.index || 0;
    return ai - bi;
  });
  
  controls.sort((a, b) => {
    const ai = a[1]?.index || 0;
    const bi = b[1]?.index || 0;
    return ai - bi;
  });

  // Use live dimensions during resize, otherwise use props data
  const currentWidth = liveDimensions?.width ?? props.data.width;
  const currentHeight = liveDimensions?.height ?? props.data.height;

  return (
    <UPNNodeStyles
      ref={nodeRef}
      selected={selected}
      width={currentWidth}
      height={currentHeight}
      data-testid="upn-node"
    >
      {/* Input sockets - positioned absolutely on the left side */}
      {inputs.map(([key, input]) =>
        input && (
          <div key={key} className="upn-input-socket">
            <RefSocket
              name="input-socket"
              emit={props.emit}
              side="input"
              socketKey={key}
              nodeId={id}
              payload={input.socket}
              data-testid="input-socket"
            />
          </div>
        )
      )}
      
      {/* Controls - this will contain the UPN component that takes up the full area */}
      <div className="upn-control" style={{ width: `${currentWidth}px`, height: `${currentHeight}px` }}>
        {controls.map(([key, control]) => {
          return control ? (
            <RefControl
              key={key}
              name="control"
              emit={props.emit}
              payload={control}
              data-testid={`control-${key}`}
            />
          ) : null;
        })}
      </div>
      
      {/* Output sockets - positioned absolutely on the right side */}
      {outputs.map(([key, output]) =>
        output && (
          <div key={key} className="upn-output-socket">
            <RefSocket
              name="output-socket"
              side="output"
              emit={props.emit}
              socketKey={key}
              nodeId={id}
              payload={output.socket}
              data-testid="output-socket"
            />
          </div>
        )
      )}
      
      {/* Resize handles - only show when node is selected */}
      {selected && (
        <>
          <div 
            className="resize-handle resize-se" 
            onMouseDown={(e) => handleResizeStart(e, 'se')}
            onPointerDown={(e) => e.stopPropagation()}
            style={{ pointerEvents: 'auto' }}
          />
          <div 
            className="resize-handle resize-s" 
            onMouseDown={(e) => handleResizeStart(e, 's')}
            onPointerDown={(e) => e.stopPropagation()}
            style={{ pointerEvents: 'auto' }}
          />
          <div 
            className="resize-handle resize-e" 
            onMouseDown={(e) => handleResizeStart(e, 'e')}
            onPointerDown={(e) => e.stopPropagation()}
            style={{ pointerEvents: 'auto' }}
          />
          <div 
            className="resize-handle resize-sw" 
            onMouseDown={(e) => handleResizeStart(e, 'sw')}
            onPointerDown={(e) => e.stopPropagation()}
            style={{ pointerEvents: 'auto' }}
          />
          <div 
            className="resize-handle resize-w" 
            onMouseDown={(e) => handleResizeStart(e, 'w')}
            onPointerDown={(e) => e.stopPropagation()}
            style={{ pointerEvents: 'auto' }}
          />
          <div 
            className="resize-handle resize-nw" 
            onMouseDown={(e) => handleResizeStart(e, 'nw')}
            onPointerDown={(e) => e.stopPropagation()}
            style={{ pointerEvents: 'auto' }}
          />
          <div 
            className="resize-handle resize-n" 
            onMouseDown={(e) => handleResizeStart(e, 'n')}
            onPointerDown={(e) => e.stopPropagation()}
            style={{ pointerEvents: 'auto' }}
          />
          <div 
            className="resize-handle resize-ne" 
            onMouseDown={(e) => handleResizeStart(e, 'ne')}
            onPointerDown={(e) => e.stopPropagation()}
            style={{ pointerEvents: 'auto' }}
          />
        </>
      )}
    </UPNNodeStyles>
  );
}
