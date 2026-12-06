import { IconFileText } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const SliceNode: NodeDefinition = {
    id: "Text/Slice",
    label: "Text Slice",
    description: "Return a portion of text from start to end",
    icon: IconFileText,
    tags: ["Text"],
    dataInputs: [
        Port.string("text", "hello"),
        Port.number("start", 0),
        Port.number("end", 1)
    ],
    dataOutputs: [
        Port.string("result")
    ],
    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        const text = context.getInputValueString(node, "text");
        return text.slice(context.getInputValueNumber(node, "start"), context.getInputValueNumber(node, "end"));
    },
};
