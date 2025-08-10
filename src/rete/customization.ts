"use client"

import { NodeEditor, type GetSchemes, ClassicPreset } from 'rete';

import { AreaExtensions, AreaPlugin } from 'rete-area-plugin';
import {
  ConnectionPlugin,
  Presets as ConnectionPresets,
} from 'rete-connection-plugin';
import {
  ReactPlugin,
  type ReactArea2D,
  Presets as ReactPresets,
} from 'rete-react-plugin';
import { createRoot } from 'react-dom/client';
import { AutoArrangePlugin, Presets as ArrangePresets } from "rete-auto-arrange-plugin";


import { CustomNode } from '../customization/CustomNode';
import { StyledNode } from '../customization/StyledNode';
import { UPNNode } from '../customization/UPNNode';
import { CustomSocket } from '../customization/CustomSocket';
import { CustomConnection } from '../customization/CustomConnection';
import { UPNConnection } from '../customization/UPNConnection';
import { 
  UPNProcessControl, 
  UPNInputControl, 
  UPNOutputControl, 
  UPNActorControl,
  UPNProcessComponent,
  UPNInputComponent,
  UPNOutputComponent,
  UPNActorComponent
} from '../customization/UPNControls';

import { addCustomBackground } from '../customization/custom-background';

// Custom Node class with width and height for auto-arrangement
class UPNBaseNode extends ClassicPreset.Node {
  width: number = 300;
  height: number = 150;

  constructor(label: string, nodeType?: string) {
    super(label);
    // Store node type for later use
    (this as any).data = { type: nodeType || 'default' };
    
    // Set specific dimensions based on node type
    switch (nodeType) {
      case 'UPNProcessNode':
        this.width = 320;
        this.height = 180;
        break;
      case 'UPNInputNode':
      case 'UPNOutputNode':
      case 'UPNActorNode':
        this.width = 180;
        this.height = 120;
        break;
      default:
        this.width = 300;
        this.height = 150;
    }
  }
}

type Schemes = GetSchemes<
  UPNBaseNode,
  ClassicPreset.Connection<UPNBaseNode, UPNBaseNode>
>;
type AreaExtra = ReactArea2D<any>;

const socket = new ClassicPreset.Socket('socket');

// Accepts optional diagram for initial rendering
export async function createEditor(container: HTMLElement) {
  const editor = new NodeEditor<Schemes>();
  const area = new AreaPlugin<Schemes, AreaExtra>(container);
  const connection = new ConnectionPlugin<any, any>();
  const reactRender = new ReactPlugin<Schemes, AreaExtra>({ createRoot });
  const arrange = new AutoArrangePlugin<any>();

  // Setup auto-arrange plugin with default preset
  arrange.addPreset(ArrangePresets.classic.setup());

  AreaExtensions.selectableNodes(area, AreaExtensions.selector(), {
    accumulating: AreaExtensions.accumulateOnCtrl(),
  });

  reactRender.addPreset(
    ReactPresets.classic.setup({
      customize: {
        node(context) {
          // Use UPNNode for UPN node types
          const upnTypes = ['UPNProcessNode', 'UPNInputNode', 'UPNOutputNode', 'UPNActorNode'];
          const nodeType = (context.payload as any)?.data?.type;
          
          if (nodeType && upnTypes.includes(nodeType)) {
            return UPNNode;
          }
          return ReactPresets.classic.Node;
        },
        control: ((data: any) => {
          const control = data.payload;
          if (control instanceof UPNProcessControl) {
            return UPNProcessComponent;
          }
          if (control instanceof UPNInputControl) {
            return UPNInputComponent;
          }
          if (control instanceof UPNOutputControl) {
            return UPNOutputComponent;
          }
          if (control instanceof UPNActorControl) {
            return UPNActorComponent;
          }
          return ReactPresets.classic.Control;
        }) as any,
        socket() {
          return CustomSocket;
        },
        connection(context) {
          // Use UPNConnection for UPN nodes, checking data.type
          const upnTypes = ['UPNProcessNode', 'UPNInputNode', 'UPNOutputNode', 'UPNActorNode'];
          
          const sourceIsUPN = (
            typeof context.payload.source === 'object' && 
            context.payload.source !== null && 
            'data' in context.payload.source && 
            (context.payload.source as any).data?.type && 
            upnTypes.includes((context.payload.source as any).data.type)
          );
          
          const targetIsUPN = (
            typeof context.payload.target === 'object' && 
            context.payload.target !== null && 
            'data' in context.payload.target && 
            (context.payload.target as any).data?.type && 
            upnTypes.includes((context.payload.target as any).data.type)
          );
          
          if (sourceIsUPN || targetIsUPN) {
            return UPNConnection;
          }
          return CustomConnection;
        },
      },
    }) as any
  );

  connection.addPreset(ConnectionPresets.classic.setup() as any);

  addCustomBackground(area);

  editor.use(area);
  area.use(connection);
  area.use(reactRender);
  area.use(arrange);

  AreaExtensions.simpleNodesOrder(area);

  return {
    editor,
    area,
    arrange,
    destroy: () => area.destroy(),
  };
}

// Separate function to load diagram data into an existing editor
export async function loadDiagram(editor: NodeEditor<Schemes>, area: AreaPlugin<Schemes, AreaExtra>, diagram: any) {
  // Clear existing nodes and connections
  const existingNodes = editor.getNodes();
  const existingConnections = editor.getConnections();
  
  for (const connection of existingConnections) {
    await editor.removeConnection(connection.id);
  }
  
  for (const node of existingNodes) {
    await editor.removeNode(node.id);
  }

  if (diagram && diagram.nodes && diagram.connections) {
    const nodeMap: Record<string, UPNBaseNode> = {};
    for (const n of diagram.nodes) {
      // Create UPNBaseNode with type-specific dimensions
      const node = new UPNBaseNode(n.label || '', n.type);
      
      // Add appropriate controls based on node type
      switch (n.type) {
        case 'UPNProcessNode':
          node.addControl('upn-process', new UPNProcessControl(
            n.activity || 'Process Activity',
            n.who || [],
            n.systems || [],
            n.extra,
            n.attachments,
            () => console.log('Drilldown clicked for:', n.id),
            () => console.log('Attachments clicked for:', n.id)
          ));
          break;
        case 'UPNInputNode':
          node.addControl('upn-input', new UPNInputControl(n.label || 'Input'));
          break;
        case 'UPNOutputNode':
          node.addControl('upn-output', new UPNOutputControl(n.label || 'Output'));
          break;
        case 'UPNActorNode':
          node.addControl('upn-actor', new UPNActorControl(n.label || 'Actor'));
          break;
      }
      
      // Add inputs/outputs based on type
      if (n.type === 'UPNInputNode') {
        node.addOutput('out', new ClassicPreset.Output(socket, ''));
      } else if (n.type === 'UPNOutputNode') {
        node.addInput('in', new ClassicPreset.Input(socket, ''));
      } else if (n.type === 'UPNProcessNode') {
        node.addInput('in', new ClassicPreset.Input(socket, ''));
        node.addOutput('out', new ClassicPreset.Output(socket, ''));
      } else if (n.type === 'UPNActorNode') {
        node.addInput('in', new ClassicPreset.Input(socket, ''));
        node.addOutput('out', new ClassicPreset.Output(socket, ''));
      } else {
        node.addInput('in', new ClassicPreset.Input(socket, 'Input'));
        node.addOutput('out', new ClassicPreset.Output(socket, 'Output'));
      }
      
      await editor.addNode(node);
      nodeMap[n.id] = node;
      if (n.position) {
        await area.translate(node.id, n.position);
      }
    }
    for (const c of diagram.connections) {
      const fromNode = nodeMap[c.from];
      const toNode = nodeMap[c.to];
      if (fromNode && toNode) {
        await editor.addConnection(new ClassicPreset.Connection(fromNode, 'out', toNode, 'in'));
      }
    }
    setTimeout(() => {
      AreaExtensions.zoomAt(area, editor.getNodes());
    }, 300);
  }
}

// Function to trigger auto-arrangement
export async function arrangeNodes(arrange: AutoArrangePlugin<any>, area: AreaPlugin<Schemes, AreaExtra>, editor: NodeEditor<Schemes>) {
  try {
    // Trigger the auto-arrangement with UPN-optimized options
    await arrange.layout({
      options: {
        'elk.algorithm': 'layered',
        'elk.direction': 'RIGHT',
        'elk.spacing.nodeNode': '80',
        'elk.layered.spacing.nodeNodeBetweenLayers': '100',
        'elk.spacing.portPort': '20',
        'elk.layered.nodePlacement.strategy': 'SIMPLE',
        'elk.layered.crossingMinimization.strategy': 'LAYER_SWEEP',
        'elk.nodeSize.constraints': 'FIXED_SIZE',
        'elk.nodeSize.options': 'DEFAULT_MINIMUM_SIZE'
      }
    });
    
    // Fit viewport to show all nodes after arrangement
    setTimeout(() => {
      AreaExtensions.zoomAt(area, editor.getNodes());
    }, 100);
  } catch (error) {
    console.error('Error during auto-arrangement:', error);
  }
}

// Additional arrangement function for vertical flow (UPN processes often flow vertically)
export async function arrangeNodesVertical(arrange: AutoArrangePlugin<any>, area: AreaPlugin<Schemes, AreaExtra>, editor: NodeEditor<Schemes>) {
  try {
    await arrange.layout({
      options: {
        'elk.algorithm': 'layered',
        'elk.direction': 'DOWN',
        'elk.spacing.nodeNode': '60',
        'elk.layered.spacing.nodeNodeBetweenLayers': '80',
        'elk.spacing.portPort': '15',
        'elk.layered.nodePlacement.strategy': 'SIMPLE',
        'elk.nodeSize.constraints': 'FIXED_SIZE',
        'elk.nodeSize.options': 'DEFAULT_MINIMUM_SIZE'
      }
    });
    
    setTimeout(() => {
      AreaExtensions.zoomAt(area, editor.getNodes());
    }, 100);
  } catch (error) {
    console.error('Error during vertical auto-arrangement:', error);
  }
}

// Animated arrangement function
export async function arrangeNodesAnimated(arrange: AutoArrangePlugin<any>, area: AreaPlugin<Schemes, AreaExtra>, editor: NodeEditor<Schemes>, vertical = false) {
  try {
    const options = vertical ? {
      'elk.algorithm': 'layered',
      'elk.direction': 'DOWN',
      'elk.spacing.nodeNode': '60',
      'elk.layered.spacing.nodeNodeBetweenLayers': '80',
      'elk.spacing.portPort': '15',
      'elk.layered.nodePlacement.strategy': 'SIMPLE',
      'elk.nodeSize.constraints': 'FIXED_SIZE',
      'elk.nodeSize.options': 'DEFAULT_MINIMUM_SIZE'
    } : {
      'elk.algorithm': 'layered',
      'elk.direction': 'RIGHT',
      'elk.spacing.nodeNode': '80',
      'elk.layered.spacing.nodeNodeBetweenLayers': '100',
      'elk.spacing.portPort': '20',
      'elk.layered.nodePlacement.strategy': 'SIMPLE',
      'elk.layered.crossingMinimization.strategy': 'LAYER_SWEEP',
      'elk.nodeSize.constraints': 'FIXED_SIZE',
      'elk.nodeSize.options': 'DEFAULT_MINIMUM_SIZE'
    };

    await arrange.layout({
      options: options as any,
      applier: async (nodes: any, animate: any) => {
        const duration = 500; // Animation duration in ms
        await animate(nodes, { 
          duration, 
          timingFunction: (t: number) => 1 - Math.pow(1 - t, 3)
        });
      }
    } as any);
    
    setTimeout(() => {
      AreaExtensions.zoomAt(area, editor.getNodes());
    }, 600); // Wait for animation to complete
  } catch (error) {
    console.error('Error during animated auto-arrangement:', error);
  }
}
