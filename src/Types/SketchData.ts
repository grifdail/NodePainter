import { NodeCollection } from "./NodeCollection";
import { NodeDefinition } from "./NodeDefinition";
import { ParameterProxy } from "./ParameterProxy";



export type SketchData = {
    nodes: NodeCollection;
    customNodes: { [key: string]: NodeDefinition; };
    globalSettings: { [key: string]: any; };
    parameterProxies: ParameterProxy[]
};
