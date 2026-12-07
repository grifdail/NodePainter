import { IconMathEqualGreater } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { Comparator, ComparatorOps } from "../../Utils/math/logicUtils";

export const CompareNode: NodeDefinition = {
    id: "Logic/Compare",
    description: "Compare two numeric value",
    icon: IconMathEqualGreater,
    tags: ["Logic", "Math"],
    alias: "Equals Lower Greater Different",
    dataInputs: [
        Port.number("a"),
        Port.number("b")
    ],
    dataOutputs: [
        Port.bool("result")
    ],

    settings: [
        {
            id: "comparator",
            type: "dropdown",
            defaultValue: ComparatorOps[0],
            options: ComparatorOps,
        },
    ],

    getData: (portId, node, context) => {
        const a = context.getInputValueNumber(node, "a");
        const b = context.getInputValueNumber(node, "b");
        const comparator = node.settings.comparator as string;
        const func = Comparator[comparator];
        if (func !== undefined) {
            return func(a, b) as boolean;
        } else {
            return false;
        }
    },
};
