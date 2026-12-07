import { IconFileText } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const ConcatNode: NodeDefinition = {
    id: "Text/Concat",
    label: "Text Concatenation",
    description: "concat two string together",
    alias: "Join",
    icon: IconFileText,
    tags: ["Text"],
    dataInputs: [
        Port.string("start", "hello"),
        Port.string("end", "world")
    ],
    dataOutputs: [
        Port.string("result")
    ],
    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        return context.getInputValueString(node, "start") + context.getInputValueString(node, "end");
    },
};
