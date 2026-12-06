import { IconMathXPlusY } from "@tabler/icons-react";
import { fraction } from "mathjs";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { portTypesWithTags } from "../../Types/PortTypeDefinitions";
import { createVector2, Vector4 } from "../../Types/vectorDataType";
import { generateOnChangeType } from "../../Utils/graph/definition/changeTypeGenerator";
import { convertTypeValue } from "../../Utils/graph/execution/convertTypeValue";
import { generateShaderCodeFromNodeData } from "../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { vectorDotProduct } from "../../Utils/math/vectorUtils";

const randomVect: Vector4 = [12.9898, 78.233, 56.128, 48.411];

export const SeededNode: NodeDefinition = {
    id: "Random/Seeded",
    label: "Seeded Random",
    description: "Generate a random value from a seed",
    icon: IconMathXPlusY,
    tags: ["Math", "Vector", "Random"],
    dataInputs: [
        {
            id: "seed",
            type: "vector2",
            defaultValue: createVector2(),
        },
    ],
    dataOutputs: [
        {
            id: "out",
            type: "number",
            defaultValue: 0,
        },
    ],

    settings: [],
    ...generateOnChangeType(portTypesWithTags(["common", "vector"], ["array"]), ["seed"], []),
    getData: (portId, node, context) => {
        return fraction(Math.sin(vectorDotProduct(context.getInputValueVector(node, "seed"), convertTypeValue(randomVect, "vector4", node.selectedType)) * 43758.5453123));
    },
    shaderRequirement: `
  float rand(float n){return fract(sin(n) * 43758.5453123);}
  float rand(vec2 st) {
    return fract(sin(dot(st, vec2(12.9898,78.233))) *  43758.5453123);
}
  float rand(vec3 st) {
    return fract(sin(dot(st, vec3(12.9898,78.233,56.128)))*43758.5453123);
}
float rand(vec4 st) {
    return fract(sin(dot(st, vec4(12.9898,78.233,56.128,48.411)))*43758.5453123);
}
`,
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "out", ["seed"], ({ seed }) => `rand(${seed})`);
    },
};
