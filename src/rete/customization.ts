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
import { CustomSocket } from '../customization/CustomSocket';
import { CustomConnection } from '../customization/CustomConnection';
import { UPNProcessNode } from '../customization/UPNProcessNode';
import { UPNInputNode } from '../customization/UPNInputNode';
import { UPNOutputNode } from '../customization/UPNOutputNode';
import { UPNActorNode } from '../customization/UPNActorNode';
import { UPNConnection } from '../customization/UPNConnection';

import { addCustomBackground } from '../customization/custom-background';

type Schemes = GetSchemes<
  ClassicPreset.Node,
  ClassicPreset.Connection<ClassicPreset.Node, ClassicPreset.Node>
>;
type AreaExtra = ReactArea2D<Schemes>;

const socket = new ClassicPreset.Socket('socket');

// Accepts optional diagram for initial rendering
export async function createEditor(container: HTMLElement, diagram?: any) {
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
          switch (context.payload.label) {
            case 'UPN Process':
              return UPNProcessNode;
            case 'UPN Input':
              return UPNInputNode;
            case 'UPN Output':
              return UPNOutputNode;
            case 'UPN Actor':
              return UPNActorNode;
            case 'Fully customized':
              return CustomNode;
            case 'Override styles':
              return StyledNode;
            default:
              return ReactPresets.classic.Node;
          }
        },
        socket() {
          return CustomSocket;
        },
        connection(context) {
          // Use UPNConnection for UPN nodes, else default
          const upnLabels = ['UPN Process', 'UPN Input', 'UPN Output', 'UPN Actor'];
          if (
            (typeof context.payload.source === 'object' && context.payload.source !== null && 'label' in context.payload.source && upnLabels.includes((context.payload.source as { label: string }).label)) ||
            (typeof context.payload.target === 'object' && context.payload.target !== null && 'label' in context.payload.target && upnLabels.includes((context.payload.target as { label: string }).label))
          ) {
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


  // If diagram is provided, use it to create nodes and connections
  if (diagram && diagram.nodes && diagram.connections) {
    const nodeMap: Record<string, ClassicPreset.Node> = {};
    for (const n of diagram.nodes) {
      let node: ClassicPreset.Node;
      switch (n.type) {
        case 'UPNProcessNode':
          node = new ClassicPreset.Node('UPN Process');
          break;
        case 'UPNInputNode':
          node = new ClassicPreset.Node('UPN Input');
          break;
        case 'UPNOutputNode':
          node = new ClassicPreset.Node('UPN Output');
          break;
        case 'UPNActorNode':
          node = new ClassicPreset.Node('UPN Actor');
          break;
        default:
          node = new ClassicPreset.Node('UPN Process');
      }
      node.label = n.label;
      // Add inputs/outputs based on type
      if (n.type === 'UPNInputNode') {
        node.addOutput('out', new ClassicPreset.Output(socket, 'To Process'));
      } else if (n.type === 'UPNOutputNode') {
        node.addInput('in', new ClassicPreset.Input(socket, 'From Process'));
      } else {
        node.addInput('in', new ClassicPreset.Input(socket, 'Input'));
        node.addOutput('out', new ClassicPreset.Output(socket, 'Output'));
      }
      // Attach custom data for rendering
      (node as any).data = {
        ...n,
        activity: n.activity,
        resource: n.resource,
        extra: n.extra,
        attachments: n.attachments,
        drilldown: n.drilldown,
      };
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
  } else {
    // Example UPN nodes (fallback)
    const process = new ClassicPreset.Node('UPN Process');
    process.addInput('in', new ClassicPreset.Input(socket, 'Input'));
    process.addOutput('out', new ClassicPreset.Output(socket, 'Output'));
    await editor.addNode(process);

    const input = new ClassicPreset.Node('UPN Input');
    input.addOutput('out', new ClassicPreset.Output(socket, 'To Process'));
    await editor.addNode(input);

    const output = new ClassicPreset.Node('UPN Output');
    output.addInput('in', new ClassicPreset.Input(socket, 'From Process'));
    await editor.addNode(output);

    const actor = new ClassicPreset.Node('UPN Actor');
    actor.addOutput('out', new ClassicPreset.Output(socket, 'To Process'));
    await editor.addNode(actor);

    await area.translate(input.id, { x: 0, y: 100 });
    await area.translate(process.id, { x: 300, y: 0 });
    await area.translate(output.id, { x: 600, y: 100 });
    await area.translate(actor.id, { x: 0, y: -100 });

    await editor.addConnection(new ClassicPreset.Connection(input, 'out', process, 'in'));
    await editor.addConnection(new ClassicPreset.Connection(actor, 'out', process, 'in'));
    await editor.addConnection(new ClassicPreset.Connection(process, 'out', output, 'in'));

    setTimeout(() => {
      AreaExtensions.zoomAt(area, editor.getNodes());
    }, 300);
  }

  return {
    destroy: () => area.destroy(),
  };
}
