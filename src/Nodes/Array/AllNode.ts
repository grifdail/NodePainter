import { IconList, IconPlus, IconSquareCheck } from "@tabler/icons-react";
import { DoubleIconGen } from "../../Components/Generics/DoubleIcon";
import { useTree } from "../../Hooks/useTree";
import { NodeData } from "../../Types/NodeData";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { portTypesWithTags } from "../../Types/PortTypeDefinitions";
import { Port } from "../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../Utils/graph/definition/changeTypeGenerator";

const createIndexNode = ({ id, positionX, positionY, selectedType }: NodeData): void => {
    setTimeout(() => {
        useTree.getState().createBlackboardNode(
            [
                {
                    key: `${id}-index`,
                    type: "number",
                    id: "index",
                },
                {
                    key: `${id}-value`,
                    type: selectedType,
                    id: "value",
                }, {
                    key: `${id}-count`,
                    type: "number",
                    id: "count",
                },
            ],
            "All index",
            positionX - 400,
            positionY,
            id
        );
    }, 10);
};

export const AllNode: NodeDefinition = {
    id: "Array/All",
    alias: "every",
    description: "Return true if evaluate is true for all of the element in the array",
    icon: DoubleIconGen(IconList, IconSquareCheck),
    tags: ["Array"],
    dataInputs: [
        {
            id: "array",
            type: "array-number",
            defaultValue: [],
        },
        {
            id: "evaluate",
            type: "bool",
            defaultValue: false,
        },
    ],
    dataOutputs: [Port.bool("result")],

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
    ...generateOnChangeType(portTypesWithTags(["common"], ["array"]), [], [], ["array"], []),
    getData: (portId, node, context) => {
        const array = context.getInputValue(node, "array", node.dataInputs["array"].type) as any[];
        if (array.length === 0) {
            return false;
        }
        context.blackboard[`${node.id}-count`] = array.length;
        context.pushIterationLevel()
        for (let i = 0; i < array.length; i++) {
            context.blackboard[`${node.id}-index`] = i;
            context.blackboard[`${node.id}-value`] = array[i];
            context.setIterationIndex(i);
            const result = context.getInputValueBoolean(node, "evaluate");
            if (!result) {
                context.popIterationLevel();
                return false;
            }

        }
        context.popIterationLevel();

        return true;
    },
}