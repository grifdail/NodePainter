import { IconLogicXor } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const XOrNode: NodeDefinition = {
    id: "Logic/xOr",
    description: "Return true only if exactly one input is true",
    icon: IconLogicXor,
    tags: ["Logic"],
    dataInputs: [
        Port.bool("a"),
        Port.bool("b"),
    ],
    dataOutputs: [
        Port.bool("result")
    ],
    settings: [],
    getData: (portId, node, context) => {
        return context.getInputValueBoolean(node, "a") !== context.getInputValueBoolean(node, "b");
    },
};
