import { IconDeviceFloppy } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { portTypesWithTags } from "../../Types/PortTypeDefinitions";
import { Port } from "../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../Utils/graph/definition/changeTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";

export const CacheNode: NodeDefinition = {
    id: "Misc/Cache",
    description: "Precompute and cache the input. The randomness wont change and it may help performance",
    icon: IconDeviceFloppy,
    tags: ["State"],
    alias: "Precompute",
    dataInputs: [
        Port.number("value"),
        Port.cacheId(),
        Port.version()
    ],
    dataOutputs: [
        Port.number("cached")],
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["common"]), ["value"], ["cached"]),
    getData: (portId, node, context) => {
        const target = readFromCacheWithVersion(context, node, () => context.getInputValue(node, "value", node.selectedType));
        return target;
    },
};
