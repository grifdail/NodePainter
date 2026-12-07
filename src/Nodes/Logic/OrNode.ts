import { IconLogicOr } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const OrNode: NodeDefinition = {
    id: "Logic/Or",
    description: "Return true only if one of the input is true",
    icon: IconLogicOr,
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
        return context.getInputValueBoolean(node, "a") || context.getInputValueBoolean(node, "b");
    },
};
