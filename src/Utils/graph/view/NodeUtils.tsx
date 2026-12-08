import { NodeData } from "../../../Types/NodeData";

export function checkPortIsUnconnected(requirePort: string[], node: NodeData) {
    return requirePort.every(portId => !node.dataInputs[portId].hasConnection);
}

