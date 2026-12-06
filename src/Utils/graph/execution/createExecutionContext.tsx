import { P5CanvasInstance } from "@p5-wrapper/react";
import { NodeCollection } from "../../../Types/NodeCollection";
import { PortConnection } from "../../../Types/PortConnection";
import { NodeData } from "../../../Types/NodeData";
import { Graphics } from "p5";
import { getImageEffectShaderCode } from "./getShaderCode";
import { getMaterialShaderCode } from "./getMaterialShaderCode";
import { PortTypeDefinitions } from "../../../Types/PortTypeDefinitions";
import { convertTypeValue } from "./convertTypeValue";
import { Vector2 } from "@use-gesture/react";
import { ImageData } from "../../../Types/ImageData";
import { Color, Gradient, Quaternion, Vector, Vector3, Vector4 } from "../../../Types/vectorDataType";
import { convertShaderType } from "./convertTypeValue";
import { sanitizeForShader } from "./sanitizeForShader";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import Rand from "rand-seed";
import { PortType } from "../../../Types/PortType";
import { getNodeTypeDefinition, getOutputPort } from "./getNode";
import { getPortValue } from "./getPortValue";
import { SketchData } from "../../../Types/SketchData";
import { SCALING_OPTIONS, START_NODE } from "../../../Nodes/StartNode";
import { BufferGeometry, Material, Object3D } from "three";
import { FakeMaterialData } from "../../../Types/MaterialData";

export type FunctionContext = {
    [key: string]: { type: PortType; value: any };
};

export type ExecutionContext = {
    update(): void;
    render(): void;
    initializeSeed(start: NodeData): unknown;
    deltaTime: number;
    deltaTimeMs: number;
    getShaderVar(nodeData: NodeData, portId: string, type: PortType, isOutput?: boolean): string;
    getImageEffectShaderCode(shader: string, uniforms: PortConnection[]): string;
    getMaterialShaderCode(shader: string, uniforms: PortConnection[]): { vertex: string; frag: string };
    findNodeOfType(type: string): NodeData | null;
    getNodeDefinition: (type: string) => NodeDefinition | undefined;
    createFunctionContext(node: NodeData): FunctionContext;
    functionStack: Array<FunctionContext>;
    time: number;
    timeMs: number;
    target: Graphics;
    lastVisitedNode: string;

    blackboard: { [key: string]: any };
    callCounts: { [key: string]: number };
    frameBlackboard: { [key: string]: any };
    getNodeOutput: (nodeId: string, portId: string) => any;
    p5: P5CanvasInstance;
    RNG: Rand;
    getNodeData: (nodeId: string) => NodeData;
    getInputValue: <T>(nodeData: NodeData, portId: string, outputValue: PortType) => T;
    getInputValueVector: (nodeData: NodeData, portId: string) => Vector;
    getInputValueVector2: (nodeData: NodeData, portId: string) => Vector2;
    getInputValueVector3: (nodeData: NodeData, portId: string) => Vector3;
    getInputValueVector4: (nodeData: NodeData, portId: string) => Vector4;
    getInputValueQuaternion: (nodeData: NodeData, portId: string) => Quaternion;
    getInputValueNumber: (nodeData: NodeData, portId: string) => number;
    getInputValueColor: (nodeData: NodeData, portId: string) => Color;
    getInputValueGradient: (nodeData: NodeData, portId: string) => Gradient;
    getInputValueImage: (nodeData: NodeData, portId: string) => null | ImageData;
    getInputValueString: (nodeData: NodeData, portId: string) => string;
    getInputValueBoolean: (nodeData: NodeData, portId: string) => boolean;
    getInputValueMaterial: (nodeData: NodeData, portId: string) => null | Material | FakeMaterialData;
    getInputValueMesh: (nodeData: NodeData, portId: string) => null | BufferGeometry;
    getInputValueDrawing: (nodeData: NodeData, portId: string) => () => void;
    getInputValueVectorArray: (nodeData: NodeData, portId: string) => Vector[];
    getGlobalSetting<T>(arg0: string): T;
    getSetting<T>(node: NodeData, arg0: string): T;
    getCallId(node: NodeData, ...args: any[]): string;
    endOfFrameCleanup(): void;
    endOfRunCleanup(): void;

    iterationStack: number[];
    pushIterationLevel: () => void;
    setIterationIndex: (n: number) => void;
    incrementIterationIndex: () => void;
    popIterationLevel: () => void;
    getIterationId: () => string;
};

export function createExecutionContext(tree: SketchData, p5: P5CanvasInstance): ExecutionContext {
    var context: ExecutionContext = {
        p5: p5 as P5CanvasInstance,
        time: 0,
        timeMs: 0,
        deltaTime: 0,
        deltaTimeMs: 0,
        blackboard: {},
        target: p5 as Graphics,
        frameBlackboard: {},
        functionStack: [],
        callCounts: {},
        lastVisitedNode: "",
        iterationStack: [],
        RNG: new Rand(),
        update() {
            context.frameBlackboard = {};
            context.timeMs = p5.millis();
            context.time = context.timeMs / 1000;
            context.deltaTimeMs = p5.deltaTime;
            context.deltaTime = context.deltaTimeMs / 1000;
        },
        getNodeOutput(nodeId, portId) {
            return getPortValue(tree, nodeId, portId, context);
        },
        getNodeData(nodeId: string) {
            return tree.nodes[nodeId];
        },
        getInputValue<T>(nodeData: NodeData, portId: string, outputType: PortType = "unknown") {
            const inputPorts = nodeData.dataInputs[portId];
            let item: [any, PortType] = [null, "unknown"];
            if (!inputPorts) {
                const def = context.getNodeDefinition(nodeData.type);
                const port = def?.dataInputs.find((port) => port.id === portId);
                if (port) {
                    return port.defaultValue;
                }
                return PortTypeDefinitions[outputType].createDefaultValue();
            }
            if (inputPorts.hasConnection) {
                const oldVisited = context.lastVisitedNode;
                context.lastVisitedNode = inputPorts.connectedNode as string;
                item = context.getNodeOutput(inputPorts.connectedNode as string, inputPorts.connectedPort as string);
                context.lastVisitedNode = oldVisited;
            } else {
                item = [inputPorts.ownValue, inputPorts.type];
            }
            return convertTypeValue(item[0], item[1], outputType) as T;
        },
        getInputValueVector: (nodeData: NodeData, portId: string) => context.getInputValue(nodeData, portId, "vector") as Vector,
        getInputValueVector2: (nodeData: NodeData, portId: string) => context.getInputValue(nodeData, portId, "vector2") as Vector2,
        getInputValueVector3: (nodeData: NodeData, portId: string) => context.getInputValue(nodeData, portId, "vector3") as Vector3,
        getInputValueVector4: (nodeData: NodeData, portId: string) => context.getInputValue(nodeData, portId, "vector4") as Vector4,
        getInputValueQuaternion: (nodeData: NodeData, portId: string) => context.getInputValue(nodeData, portId, "quaternion") as Quaternion,
        getInputValueNumber: (nodeData: NodeData, portId: string) => context.getInputValue(nodeData, portId, "number") as number,
        getInputValueColor: (nodeData: NodeData, portId: string) => context.getInputValue(nodeData, portId, "color") as Color,
        getInputValueGradient: (nodeData: NodeData, portId: string) => context.getInputValue(nodeData, portId, "gradient") as Gradient,
        getInputValueImage: (nodeData: NodeData, portId: string) => context.getInputValue(nodeData, portId, "image") as ImageData,
        getInputValueString: (nodeData: NodeData, portId: string) => context.getInputValue(nodeData, portId, "string") as string,
        getInputValueBoolean: (nodeData: NodeData, portId: string) => context.getInputValue(nodeData, portId, "bool") as boolean,
        getInputValueMaterial: (nodeData: NodeData, portId: string) => context.getInputValue(nodeData, portId, "material"),
        getInputValueMesh: (nodeData: NodeData, portId: string) => context.getInputValue(nodeData, portId, "mesh"),
        getInputValueVectorArray: (nodeData: NodeData, portId: string) => context.getInputValue(nodeData, portId, "array-vector") as Vector[],
        getInputValueDrawing: (nodeData: NodeData, portId: string) => (context.getInputValue(nodeData, portId, "drawing2d") || (() => { })) as () => void,
        getShaderVar(nodeData, portId, type: PortType, isOutput = false) {
            const inputPorts = nodeData.dataInputs[portId];
            if (!inputPorts || isOutput) {
                return `${sanitizeForShader(nodeData.id)}_${sanitizeForShader(portId)}`;
            }
            if (inputPorts.hasConnection) {
                const outPort = getOutputPort(tree, inputPorts.connectedNode as string, inputPorts.connectedPort as string);
                return convertShaderType(`${sanitizeForShader(inputPorts.connectedNode)}_${sanitizeForShader(inputPorts.connectedPort)}`, outPort?.type as PortType, inputPorts.type);
            } else {
                const converter = PortTypeDefinitions[inputPorts.type].convertToShaderValue;
                return converter ? converter(inputPorts.ownValue) : "";
            }
        },
        getGlobalSetting<T>(arg0: string) {
            return tree.globalSettings[arg0] as T;
        },
        getSetting<T>(node: NodeData, arg0: string) {
            const def = context.getNodeDefinition(node.type);
            const settingDef = def?.settings?.find(a => a.id === arg0);
            const globalKey = settingDef?.globalKey || node.overrideGlobalSetting?.[arg0];
            if (globalKey) {
                return context.getGlobalSetting<T>(globalKey);
            } else {
                return node.settings[arg0] as T;
            }
        },
        createFunctionContext(node: NodeData) {
            return Object.fromEntries(
                Object.keys(node.dataInputs).map((key) => {
                    const type = node.dataInputs[key].type;
                    return [key, { type, value: context.getInputValue(node, key, type) }];
                })
            );
        },
        findNodeOfType(type) {
            const nodes = tree?.nodes as NodeCollection;
            for (const key in nodes) {
                if (nodes[key].type === type) {
                    return nodes[key];
                }
            }
            return null;
        },
        getNodeDefinition(type) {
            return getNodeTypeDefinition(tree, type);
        },
        getImageEffectShaderCode(shader, ports) {
            return getImageEffectShaderCode(shader, ports, tree, context);
        },
        getMaterialShaderCode(shader, ports) {
            return getMaterialShaderCode(shader, ports, tree, context);
        },
        getCallId: function (node: NodeData, ...args: any[]): string {
            const result = `${node.id} - ${context.callCounts[node.id] || 0} - ${args.join(" - ")}`;
            context.callCounts[node.id] = (context.callCounts[node.id] || 0) + 1;
            return result;
        },
        endOfFrameCleanup: function (): void {
            context.callCounts = {};
        },
        endOfRunCleanup: function (): void {
            Object.keys(context.blackboard).forEach((key) => {
                if (context.blackboard[key] && typeof context.blackboard[key].dispose === "function") {
                    console.log(`Disposing of ${key}`);
                    context.blackboard[key].dispose();
                }
            });
        },
        initializeSeed(start) {
            const s = start.settings.seed?.mode === "static" ? start.settings.seed.seed : Date.now();
            context.RNG = new Rand(s.toString());
        },
        render() {
            const start = tree.nodes[START_NODE];
            const result = context.getInputValue(start, "drawing", "drawing2d");

            if (typeof result === "function") {
                const sizing = start.settings.scalling;
                const scale = getCanvasScale(sizing, context.p5.width, context.p5.height);

                context.p5.push();
                context.p5.scale(...scale);

                result();
                context.p5.pop();

            }
            context.endOfFrameCleanup();
        },
        pushIterationLevel: function (): void {
            context.iterationStack.push(0);
        },
        setIterationIndex: function (n: number): void {
            context.iterationStack[context.iterationStack.length - 1] = n;
        },
        incrementIterationIndex: function (): void {
            context.iterationStack[context.iterationStack.length - 1]++;
        },
        popIterationLevel: function (): void {
            context.iterationStack.pop();
        },
        getIterationId: function (): string {
            return context.iterationStack.join("/")
        }
    };
    return context;
}


function getCanvasScale(sizing: keyof typeof SCALING_OPTIONS, width: number, height: number) {

    return SCALING_OPTIONS[sizing]?.(width, height) || [1, 1] as const
}

