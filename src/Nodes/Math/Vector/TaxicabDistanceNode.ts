import { IconMathXPlusY } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { createVector2 } from "../../../Types/vectorDataType";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";

export const TaxicabDistanceNode: NodeDefinition = {
    id: "Math/Vector/TaxicabDistance",
    description: "Return the sum of the distance of each coordinate",
    icon: IconMathXPlusY,
    featureLevel: 90,
    tags: ["Math", "Vector"],
    dataInputs: [
        {
            id: "a",
            type: "vector2",
            defaultValue: createVector2(),
        },
        {
            id: "b",
            type: "vector2",
            defaultValue: createVector2(),
        },
    ],
    dataOutputs: [
        Port.number("out"),
    ],

    codeBlockType: "expression",
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["common", "vector"], ["array"]), ["a", "b"], []),
    getData: (portId, node, context) => {
        const a = context.getInputValueVector(node, "a");
        const b = context.getInputValueVector(node, "b");
        return a.reduce((acc, _, i) => acc + Math.abs(a[i] - b[i]), 0);
    },
};
