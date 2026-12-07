import { IconArrowUpRightCircle } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";
import { vectorProject } from "../../../Utils/math/vectorUtils";

export const ProjectNode: NodeDefinition = {
    id: "Math/Vector/Project",
    label: "Project Vector",
    description: "Project the vector A on vector B",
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
        return vectorProject(a, b);
    },
    getShaderCode(node, context) {
        return generateShaderCodeFromNodeData(node, context, "dot", ["a", "b"], ({ a, b }) => `dot(${a}, ${b})`);
    },
};
