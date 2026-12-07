import { IconFileText } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const LengthNode: NodeDefinition = {
    id: "Text/Length",
    label: "Text Lenght",
    description: "Return the lenght of the text",
    icon: IconFileText,
    tags: ["Text"],
    dataInputs: [
        Port.string("text", "hello")
    ],
    dataOutputs: [
        Port.number("length")
    ],

    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        const text = context.getInputValueString(node, "text");
        return text.length;
    },
};
