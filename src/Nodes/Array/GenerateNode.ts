import { IconList, IconPlus } from "@tabler/icons-react";
import { useTree } from "../../Hooks/useTree";
import { NodeData } from "../../Types/NodeData";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { portTypesWithTags } from "../../Types/PortTypeDefinitions";
import { Port } from "../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../Utils/graph/definition/changeTypeGenerator";
import { Constraints } from "../../Utils/ui/applyConstraints";

const createIndexNode = ({ id, positionX, positionY }: NodeData): void => {
    setTimeout(() => {
        useTree.getState().createBlackboardNode(
            [
                {
                    key: `${id}-index`,
                    type: "number",
                    id: "index",
                },
                {
                    key: `${id}-count`,
                    type: "number",
                    id: "count",
                },
            ],
            "Generate Array index",
            positionX - 400,
            positionY,
            id
        );
    }, 10);
};

export const GenerateNode: NodeDefinition = {
    id: "Array/Generate",
    label: "Generate Array",
    description: "Execute an instruction multiple time",
    featureLevel: 80,
    icon: IconList,
    tags: ["Array"],
    dataInputs: [
        Port.number("count", 10, [Constraints.Integer(), Constraints.Positive()]),
        Port.number("value", 0),
    ],
    dataOutputs: [{ id: "array", type: "array-number", defaultValue: [] }],

    settings: [
        {
            id: "buttons",
            type: "button",
            button: {
                label: "Create index node",
                icon: IconPlus,
                onClick: createIndexNode,
            },
        },
    ],
    ...generateOnChangeType(portTypesWithTags(["common"], ["array"]), ["value"], [], [], ["array"]),

    getData: (portId, node, context) => {
        const count = context.getInputValueNumber(node, "count");
        context.blackboard[`${node.id}-count`] = count;
        context.pushIterationLevel()
        const array = [];
        for (let i = 0; i < count; i++) {
            context.blackboard[`${node.id}-index`] = i;
            context.setIterationIndex(i);
            array[i] = context.getInputValue(node, "value", node.selectedType);
        }
        context.popIterationLevel();
        return array;
    },
};
