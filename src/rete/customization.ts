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

type Schemes = GetSchemes<
  ClassicPreset.Node,
  ClassicPreset.Connection<ClassicPreset.Node, ClassicPreset.Node>
>;
type AreaExtra = ReactArea2D<Schemes>;

const socket = new ClassicPreset.Socket('socket');

// Accepts optional diagram for initial rendering
export async function createEditor(container: HTMLElement) {
  const editor = new NodeEditor<Schemes>();
  const area = new AreaPlugin<Schemes, AreaExtra>(container);
  const connection = new ConnectionPlugin<Schemes, AreaExtra>();
  const reactRender = new ReactPlugin<Schemes, AreaExtra>({ createRoot });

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
        control(data) {
          if (data.payload instanceof UPNProcessControl) {
            return UPNProcessComponent;
          }
          if (data.payload instanceof UPNInputControl) {
            return UPNInputComponent;
          }
          if (data.payload instanceof UPNOutputControl) {
            return UPNOutputComponent;
          }
          if (data.payload instanceof UPNActorControl) {
            return UPNActorComponent;
          }
          return ReactPresets.classic.Control;
        },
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
    })
  );

  connection.addPreset(ConnectionPresets.classic.setup());

  addCustomBackground(area);

  editor.use(area);
  area.use(connection);
  area.use(reactRender);

  AreaExtensions.simpleNodesOrder(area);

  return {
    editor,
    area,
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
    const nodeMap: Record<string, ClassicPreset.Node> = {};
    for (const n of diagram.nodes) {
      // Create standard Rete nodes
      const node = new ClassicPreset.Node(n.label || '');
      
      // Store type data for connection detection
      (node as any).data = { type: n.type };
      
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
