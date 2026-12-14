import { BlackboardPortData } from "../Nodes/Misc/BlackboardNode";
import { ExecutionContext } from "../Utils/graph/execution/createExecutionContext";
import { Snippet } from "../Utils/graph/modification/snippets";
import { BoundingBox } from "./BoundingBox";
import { CustomNodeEditingType } from "./CustomFunctionCreationContextStore";
import { EDirection } from "./EDirection";
import { ExportedCustomFunction } from "./ExportedCustomFunction";
import { NodeCollection } from "./NodeCollection";
import { NodeData } from "./NodeData";
import { NodeDefinition } from "./NodeDefinition";
import { ParameterProxy } from "./ParameterProxy";
import { PortConnection } from "./PortConnection";
import { PortDefinition } from "./PortDefinition";
import { PortRole } from "./PortRole";
import { PortType } from "./PortType";
import { SketchSave } from "./SketchTemplate";

export type TreeStoreProxyData = {
    parameterProxies: ParameterProxy[],
    addParameterProxy: (p: ParameterProxy) => void;
    removeParameterProxy: (p: ParameterProxy) => void;
    updateParameterProxy: (p: ParameterProxy) => void;
}

export type TreeStore = {

    key: number;
    nodes: NodeCollection;
    editedGraph?: string;
    customNodes: { [key: string]: NodeDefinition };
    nodeDeletionCount: number;
    globalSettings: { [key: string]: any };
    getNodeLibrary: () => { [key: string]: NodeDefinition };
    getNodeTypeDefinition: (type: string | NodeData) => NodeDefinition;
    getNode: (id: string) => NodeData;
    getInputPort: (id: string, portId: string) => PortConnection;
    getOutputPort: (id: string, portId: string) => PortDefinition;
    setNodePosition: (id: string, x: number, y: number) => void;
    addNode: (nodeType: string, posX: number, posY: number, modifier?: ((node: NodeData, def: NodeDefinition) => void) | null) => NodeData;
    addEdge: (sourceId: string, sourcePort: string, targetId: string, targetPort: string) => void;
    getPortValue: (nodeId: string, portId: string, context: ExecutionContext) => [any, PortType];
    removeDataConnection: (node: string, port: string) => void;
    removeOutputConnection: (node: string, port: string) => void;
    setNodeInputValue: (node: string, portId: string, newValue: any) => void;
    setNodeSetting: (node: string, settingId: string, newValue: any) => void;
    resetNode: (node: string) => void;
    resetPort: (node: string, portId: string) => void;
    deleteNode: (node: string) => void;
    deleteNodes: (node: string[]) => void;
    duplicateNode: (node: string) => void;
    reset: () => void;
    loadTemplate: (temp: SketchSave) => boolean;
    exportTemplate: () => SketchSave;
    createStructType: (ports: PortDefinition[], name: string) => void;
    createFunction: (def: NodeDefinition) => void;
    createShader: (def: NodeDefinition) => void;
    createShaderMaterial: (def: NodeDefinition) => void;
    createSimulation: (def: NodeDefinition) => void;
    setEditedGraph: (graph: string | undefined) => void;
    enforceValidGraph: () => void;
    executeCallback: (nodeId: string, fn: (node: NodeData, tree: TreeStore) => void) => void;
    changeNodeType: (id: string, type: PortType) => void;
    getCustomNodeEditingType: () => CustomNodeEditingType;
    createFunctionFromNodes: (nodesId: string[], id: string) => boolean;
    exportCustomeFunction: (id: string) => { definitions: NodeDefinition[]; nodes: NodeCollection };
    loadCustomeFunction: (customFunctionData: ExportedCustomFunction) => void;
    getSketchName: () => string;
    setSketchName: (name: string) => void;
    freeSpace: (direction: EDirection, amount: number, offsetX: number, offsetY: number) => void;
    createBlackboardNode: (port: BlackboardPortData[], name: string, x: number, y: number, pairedNode: string) => void;
    createDecomposeNode: (port: PortDefinition[], name: string, x: number, y: number) => void;
    dangerouselyUpdateNode: (nodeId: string, cb: (node: NodeData) => void) => void;
    sortAroundNode: (nodeId: string) => void;
    replaceInputs: (filter: (node: NodeData) => boolean, newPorts: PortDefinition[]) => void;
    replaceOutput: (filter: (node: NodeData) => boolean, newPorts: PortDefinition[]) => void;
    reloadPort: (node: NodeData, def: NodeDefinition) => void;
    convertPortToNode(nodeId: string, id: string, role: PortRole): void;
    align: (nodeIds: string[], callback: (boundingBox: BoundingBox, nodes: { node: NodeData; boundingBox: BoundingBox }[]) => void) => void;
    loadSnipets: (snipets: Snippet, posX: number, posY: number, graph: string | undefined, callback: (arg: Record<string, string>) => void) => void;


} & TreeStoreProxyData;

