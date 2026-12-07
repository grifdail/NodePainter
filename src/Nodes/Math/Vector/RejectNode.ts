import { IconArrowUpRightCircle } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { vectorReject } from "../../../Utils/math/vectorUtils";

export const RejectNode: NodeDefinition = {
    id: "Math/Vector/RejectNode",
    label: "Reject Vector",
    description: "Project the vector A on a vector or plane that's perpendicular to vector b",
    icon: IconArrowUpRightCircle,
    tags: ["Vector"],
    dataInputs: [
        Port.vector3("a"),
        Port.vector3("b"),
    ],
    dataOutputs: [
        Port.vector3("out"),
    ],

    codeBlockType: "expression",
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["common", "true-vector"], ["array"]), ["a", "b"], ["out"]),
    getData: (portId, node, context) => {
        const a = context.getInputValueVector3(node, "a");
        const b = context.getInputValueVector3(node, "b");
        return vectorReject(a, b);
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "dot", ["a", "b"], ({ a, b }) => `dot(${a}, ${b})`);
    },
};
