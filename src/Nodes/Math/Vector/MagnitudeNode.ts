import { IconArrowUpRightCircle } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { vectorMagnitude } from "../../../Utils/math/vectorUtils";

export const MagnitudeNode: NodeDefinition = {
    id: "Math/Vector/Magnitude",
    description: "Return the length of a vector",
    alias: "Length Size Norm",
    icon: IconArrowUpRightCircle,
    tags: ["Vector"],
    dataInputs: [
        Port.vector2("vec"),
    ],
    dataOutputs: [
        Port.number("length"),
    ],
    codeBlockType: "expression",
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["common", "vector"], ["array"]), ["vec"], []),
    getData: (portId, node, context) => {
        const vec = context.getInputValueVector(node, "vec");
        return vectorMagnitude(vec);
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "length", ["vec"], ({ vec }) => `length(${vec})`);
    },
};
