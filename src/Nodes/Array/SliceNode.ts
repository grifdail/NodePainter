import { IconList } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { portTypesWithTags } from "../../Types/PortTypeDefinitions";
import { Port } from "../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../Utils/graph/definition/changeTypeGenerator";
import { Constraints } from "../../Utils/ui/applyConstraints";

export const SliceNode: NodeDefinition = {
    id: "Array/Slice",
    description: "Return a portion of the value",
    icon: IconList,
    tags: ["Array"],
    dataInputs: [
        Port["array-number"]("array"),
        Port.number("start", 0, [Constraints.Positive(), Constraints.Integer()]),
        Port.number("count", 2, [Constraints.Positive(), Constraints.Integer()])
    ],
    dataOutputs: [
        Port["array-number"]("out")
    ],
    codeBlockType: "expression",
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["common"], ["array"]), [], [], ["array"], ["out"]),
    getData: (portId, node, context) => {
        const array = context.getInputValue(node, "array", node.dataInputs.array.type) as Array<any>;
        const start = Math.floor(context.getInputValueNumber(node, "start"));
        const count = Math.floor(context.getInputValueNumber(node, "count"));

        if (start >= array.length) {
            return [];
        }
        return array.slice(start, Math.min(array.length, start + count));
    },
};
