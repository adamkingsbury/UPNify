import { type ClassicPreset } from "rete";
import styled from "styled-components";
import { $socketsize } from "./vars";

const Styles = styled.div`
  cursor: pointer;
  border: 2px solid #5C6BC0;
  width: ${$socketsize}px;
  height: ${$socketsize}px;
  border-radius: 50%;
  background: #fff;
  z-index: 2;
  box-sizing: border-box;
  transition: all 0.2s ease;
  
  &:hover {
    background: #5C6BC0;
    border-color: #3F51B5;
    transform: scale(1.1);
  }
`;

export function CustomSocket<T extends ClassicPreset.Socket>(props: {
  data: T;
}) {
  return <Styles title={props.data.name} />;
}
