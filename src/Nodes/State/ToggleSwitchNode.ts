import { IconCircuitSwitchOpen } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";

export const ToggleSwitchNode: NodeDefinition = {
    id: "State/ToggleSwitch",
    label: "Toggle Switch",
    icon: IconCircuitSwitchOpen,
    description: "Toggle between true and false when its inputs are true",

    dataInputs: [
        Port.bool("on"),
        Port.bool("off"),
        Port.tick(),
        Port.reset(),
        Port.cacheId()
    ],
    dataOutputs: [
        Port.bool("out")
    ],
    tags: ["State"],
    settings: [],
    getData(portId, node, context) {
        return readFromCacheWithVersion<boolean>(context, node, (previous) => {
            const on = context.getInputValueBoolean(node, "on");
            const off = context.getInputValueBoolean(node, "off");


            if (off || previous === undefined) {
                return false;
            }
            if (on) {
                return true;
            }

            return !!previous;
        });
    },
};
