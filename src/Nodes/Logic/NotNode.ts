import { IconLogicNot } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const NotNode: NodeDefinition = {
    id: "Logic/Not",
    description: "Return the oposite of the input",
    icon: IconLogicNot,
    tags: ["Logic"],
    dataInputs: [
        Port.bool("a")
    ],
    dataOutputs: [
        Port.bool("result")
    ],
    settings: [],
    getData: (portId, node, context) => {
        return !context.getInputValueBoolean(node, "a");
    },
};
