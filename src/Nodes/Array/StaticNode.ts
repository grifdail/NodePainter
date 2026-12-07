import { IconList, IconPlus } from "@tabler/icons-react";
import { NodeData } from "../../Types/NodeData";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { PortType } from "../../Types/PortType";
import { PortTypeDefinitions, portTypesWithTags } from "../../Types/PortTypeDefinitions";
import { Port } from "../../Types/PortTypeGenerator";
import { convertTypeValue } from "../../Utils/graph/execution/convertTypeValue";
import { createPortConnection } from "../../Utils/graph/modification/createPortConnection";

const addNewPort = (node: NodeData) => {
    const count = Object.entries(node.dataInputs).length;
    node.dataInputs[`value-${count}`] = createPortConnection({
        id: `value-${count}`,
        type: node.selectedType,
        defaultValue: PortTypeDefinitions[node.selectedType].createDefaultValue(),
    });
};

export const StaticNode: NodeDefinition = {
    id: "Array/Static",
    description: "Create an array from multiple static value",
    icon: IconList,
    tags: ["Array"],
    dataInputs: [
        Port.color("value-0"),
        Port.color("value-1")
    ],
    dataOutputs: [
        Port.color("out")
    ],
    settings: [
        {
            id: "buttons",
            type: "button",
            button: {
                label: "Add a new Port",
                icon: IconPlus,
                onClick: addNewPort,
            },
        },
    ],
    availableTypes: portTypesWithTags(["common"], ["array"]),
    onChangeType(node, type) {
        Object.keys(node.dataInputs).forEach((key) => {
            node.dataInputs[key].ownValue = convertTypeValue(node.dataInputs[key].ownValue, node.dataInputs[key].type, type);
            node.dataInputs[key].type = type;
        });
        node.dataOutputs["out"].type = `array-${type}` as PortType;
    },
    getData: (portId, node, context) => {
        const entries = Object.keys(node.dataInputs);
        return entries.map((key) => context.getInputValue(node, key, node.selectedType));
    },
    hasOutput(output, def) {
        const arrayType = output.startsWith("array-") ? (output.slice(6) as PortType) : null;
        if (arrayType === null) {
            return null;
        }
        return def.availableTypes?.includes(arrayType) ? arrayType : null;
    },
    hasInput(input, def) {
        return def.availableTypes?.includes(input) ? input : null;
    },
    contextMenu: {
        "Add a port": addNewPort,
        "Remove last port": (node) => {
            const entries = Object.entries(node.dataInputs);
            if (entries.length > 1) {
                const [key] = entries[entries.length - 1];
                delete node.dataInputs[key];
            }
        },
    },
};
