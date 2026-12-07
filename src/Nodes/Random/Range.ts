import { IconArrowsShuffle } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";

export const RangeNode: NodeDefinition = {
    id: "Random/Range",
    label: "Random Range",
    description: "A random value between two number",
    icon: IconArrowsShuffle,
    tags: ["Random"],
    dataInputs: [
        Port.number("min", 0),
        Port.number("max", 100),
        Port.cacheId(),
        Port.Hidden.version()
    ],
    dataOutputs: [
        Port.number("value")
    ],
    settings: [],
    getData: (portId, node, context) => {
        const min = context.getInputValueNumber(node, "min");
        const max = context.getInputValueNumber(node, "max");
        const r = readFromCacheWithVersion(context, node, () => context.RNG.next());
        return r * (max - min) + min;
    },
};
