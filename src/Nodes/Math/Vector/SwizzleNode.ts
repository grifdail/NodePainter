import { IconMathXy } from "@tabler/icons-react";
import { SwizzleSetting, validSwizzleType } from "../../../Components/Settings/SwizzleSetting";
import { useTree } from "../../../Hooks/useTree";
import { NodeDefinitionWithOwnSetting } from "../../../Types/NodeDefinition";
import { PortType } from "../../../Types/PortType";
import { PortTypeDefinitions } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { createVector2 } from "../../../Types/vectorDataType";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { performSwizzle } from "../../../Utils/math/swizzle/PerformSwizzle";

export const SwizzleNode: NodeDefinitionWithOwnSetting = {
    id: "Math/Vector/Swizzle",
    description: "Reorder vector components",
    icon: IconMathXy,
    featureLevel: 80,
    tags: ["Math", "Vector"],
    dataInputs: [
        {
            id: "vec",
            type: "vector2",
            defaultValue: createVector2(),
        },
    ],
    dataOutputs: [
        Port.vector2("out"),
    ],

    settings: [
        {
            id: "swizzle",
            type: "own-setting",
            defaultValue: { output: "vector2", components: ["x", "y"] },
            onChange: (node, newValue, oldValue, definitions, nodeDef) => {
                useTree.getState().replaceOutput((t) => t.id === node.id, [
                    {
                        id: "out",
                        type: newValue.output,
                        defaultValue: []
                    }
                ])
            },
        }
    ],
    ...generateOnChangeType(validSwizzleType, ["vec"], []),
    getData: (portId, node, context) => {
        const a = context.getInputValueVector(node, "vec");
        const vectorLength = PortTypeDefinitions[node.settings.swizzle.output as PortType].vectorLength || 3;
        return performSwizzle(a, node.settings.swizzle.components.join(""), vectorLength);
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "out", ["vec", "scale"], ({ vec, scale }) => `${vec} * ${scale}`);
    },
    ...SwizzleSetting,
};
