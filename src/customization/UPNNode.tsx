import { type ClassicScheme, type RenderEmit, Presets } from "rete-react-plugin";
import styled, { css } from "styled-components";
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
  min-width: ${props => props.width || 300}px !important;
  min-height: ${props => props.height || 150}px !important;
  max-width: ${props => props.width || 300}px !important;
  max-height: ${props => props.height || 150}px !important;
  
  ${(props) =>
    props.selected &&
    css`
      .upn-control {
        box-shadow: 0 0 0 3px rgba(255, 0, 0, 0.3) !important;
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
  }
  
  .upn-output-socket {
    position: absolute;
    right: -${$socketsize / 2}px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
  }
`;

type Props<S extends ClassicScheme> = {
  data: S["Node"] & NodeExtraData;
  emit: RenderEmit<S>;
};

export function UPNNode<Scheme extends ClassicScheme>(props: Props<Scheme>) {
  const inputs = Object.entries(props.data.inputs);
  const outputs = Object.entries(props.data.outputs);
  const controls = Object.entries(props.data.controls);
  const selected = props.data.selected || false;
  const { id } = props.data;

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

  return (
    <UPNNodeStyles
      selected={selected}
      width={props.data.width}
      height={props.data.height}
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
      <div className="upn-control">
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
    </UPNNodeStyles>
  );
}
