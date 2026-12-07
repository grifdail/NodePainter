import { IconList, IconQuestionMark } from "@tabler/icons-react";
import { DoubleIconGen } from "../../Components/Generics/DoubleIcon";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { portTypesWithTags } from "../../Types/PortTypeDefinitions";
import { Port } from "../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../Utils/graph/definition/changeTypeGenerator";

export const CountNode: NodeDefinition = {
    id: "Array/Count",
    description: "Count the number of element in an array",
    icon: DoubleIconGen(IconList, IconQuestionMark),
    alias: "Length Size Count",
    tags: ["Array"],
    dataInputs: [
        Port["array-number"]("array")
    ],
    codeBlockType: "expression",
    dataOutputs: [
        Port.number("out", 0),
    ],
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["array"]), ["array"], []),
    getData: (portId, node, context) => {
        const array = context.getInputValue(node, "array", node.selectedType) as any[];

        return array.length;
    },
};
