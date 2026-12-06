import { NodeData } from "../../../Types/NodeData";
import { PortConnection } from "../../../Types/PortConnection";
import { canConvertCode } from "../execution/convertTypeValue";

export function ensureValidGraph(state: any) {
  for (const nodeId in state.nodes) {
    const selfNode = state.nodes[nodeId] as NodeData;
    for (const input in selfNode.dataInputs) {
      const port = selfNode.dataInputs[input] as PortConnection;
      if (port.hasConnection) {
        const targetNode = state.nodes[port.connectedNode as string] as NodeData;
        if (!targetNode) {
          port.hasConnection = false;
          port.connectedNode = null;
          port.connectedPort = null;
        }

        const defPort = targetNode.dataOutputs[port.connectedPort as string];
        if (!defPort || !canConvertCode(defPort.type, port.type)) {
          port.hasConnection = false;
          port.connectedNode = null;
          port.connectedPort = null;
        }
      }
    }
  }
}
