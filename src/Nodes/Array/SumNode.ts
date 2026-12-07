import { IconList } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { PortType } from "../../Types/PortType";
import { PortTypeDefinitions, portTypesWithProperty } from "../../Types/PortTypeDefinitions";
import { Port } from "../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../Utils/graph/definition/changeTypeGenerator";

export const SumNode: NodeDefinition = {
    id: "Array/Sum",
    description: "Sum up all the value in the array",
    icon: IconList,
    tags: ["Array"],
    dataInputs: [
        Port["array-number"]("array"),
    ],
    dataOutputs: [
        Port.number("out")
    ],

    settings: [],
    ...generateOnChangeType(portTypesWithProperty("additionOperator"), [], ["out"], ["array"]),
    getData: (portId, node, context) => {
        const array = context.getInputValue(node, "array", `array-${node.selectedType}` as PortType) as Array<any>;
        const operator = PortTypeDefinitions[node.selectedType].additionOperator || ((a, b) => a + b);
        return array.reduce(operator, PortTypeDefinitions[node.selectedType].createDefaultValue());
    },
};
