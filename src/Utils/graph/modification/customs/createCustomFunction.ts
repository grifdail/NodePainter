import { original } from "immer";
import { copyInputPortsValues } from "../../../../Hooks/copyInputPortsValues";
import { copyNodePosition } from "../../../../Hooks/copyNodePosition";
import { CustomFunctionEnd } from "../../../../Nodes/Technical/CustomFunction/CustomFunctionEnd";
import { CustomFunctionStart } from "../../../../Nodes/Technical/CustomFunction/CustomFunctionStart";
import { NodeDefinition } from "../../../../Types/NodeDefinition";
import { TreeStore } from "../../../../Types/TreeStore";
import { resetCamera } from "../../../ui/resetCamera";
import { createNodeData } from "../createNodeData";
import { createPortConnection } from "../createPortConnection";

export function createCustomFunction(def: NodeDefinition, state: TreeStore) {
    const start = getCustomFunctionStartId(def);
    const end = getCustomFunctionEndId(def);
    state.customNodes[def.id] = def;
    const startNodeDef: NodeDefinition = {
        IsUnique: true,
        hideInLibrary: true,
        description: "",
        id: start,
        tags: [],
        dataInputs: [],
        dataOutputs: structuredClone(def.dataInputs),
        settings: [],
        executeAs: CustomFunctionStart.id,
    };
    const endNodeDef: NodeDefinition = {
        IsUnique: true,
        description: "",
        hideInLibrary: true,
        id: end,
        tags: [],
        dataInputs: structuredClone(def.dataOutputs),
        dataOutputs: [],

        settings: [],
        executeAs: CustomFunctionEnd.id
    };
    state.customNodes[start] = startNodeDef;
    state.customNodes[end] = endNodeDef;
    const newStartNode = createNodeData(startNodeDef, 0, 0, start, def.id);
    const newEndNode = createNodeData(endNodeDef, 600, 0, end, def.id);
    copyNodePosition(state.nodes[end], newEndNode);
    copyNodePosition(state.nodes[start], newStartNode);
    copyInputPortsValues(state.nodes[end], newEndNode);
    state.nodes[start] = newStartNode;
    state.nodes[end] = newEndNode;
    for (const nodeId in original(state.nodes)) {
        const node = state.nodes[nodeId];
        if (node.type === def.id) {
            def.dataInputs.forEach((port) => {
                if (node.dataInputs[port.id] === undefined || node.dataInputs[port.id].type !== port.type) {
                    node.dataInputs[port.id] = createPortConnection(port);
                }
            });
            def.dataOutputs.forEach((port) => {
                if (node.dataOutputs[port.id] === undefined || node.dataOutputs[port.id].type !== port.type) {
                    node.dataOutputs[port.id] = structuredClone(port);
                }
            });
        }
    }
    state.editedGraph = def.id;

    resetCamera();
}
export function getCustomFunctionEndId(def: NodeDefinition | string) {
    const id = typeof def === "string" ? def : def.id;
    return `${id}-end`;
}
export function getCustomFunctionStartId(def: NodeDefinition | string) {
    const id = typeof def === "string" ? def : def.id;
    return `${id}-start`;
}
