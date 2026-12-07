import { IconLogicAnd } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const AndNode: NodeDefinition = {
    id: "Logic/And",
    description: "Return true only if both input are true",
    icon: IconLogicAnd,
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
        return context.getInputValueBoolean(node, "a") && context.getInputValueBoolean(node, "b");
    },
};
