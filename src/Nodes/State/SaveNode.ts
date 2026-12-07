import { IconDeviceFloppy } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { portTypesWithTags } from "../../Types/PortTypeDefinitions";
import { Port } from "../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../Utils/graph/definition/changeTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";

export const SaveNode: NodeDefinition = {
    id: "State/Save",
    label: "Save",
    icon: IconDeviceFloppy,
    description: "Save the input when the save boolean is on",

    dataInputs: [
        Port.bool("in"),
        Port.bool("save"),
        Port.tick(),
        Port.reset(),
        Port.cacheId()
    ],
    dataOutputs: [
        Port.bool("out")
    ],
    tags: ["State"],
    ...generateOnChangeType(portTypesWithTags(["common"]), ["in"], ["out"]),
    settings: [],
    getData(portId, node, context) {
        return readFromCacheWithVersion<any>(context, node, (previous) => {
            const current = context.getInputValue(node, "in", node.selectedType);
            const save = context.getInputValueBoolean(node, "save");
            if (previous === undefined) {
                previous = current;
            }

            if (save) {
                return current;
            }
            return previous;
        })
    },
};
