import { IconArrowsShuffle } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";

export const BoolNode: NodeDefinition = {
    id: "Random/Bool",
    label: "Random Boolean",
    description: "A random coin toss with a specific probability",
    icon: IconArrowsShuffle,
    tags: ["Random"],
    dataInputs: [
        Port.slider("probability"),
        Port.cacheId(),
        Port.Hidden.version()
    ],
    dataOutputs: [Port.bool("value")],

    settings: [],
    getData: (portId, node, context) => {
        const probability = context.getInputValueNumber(node, "probability");
        const r = readFromCacheWithVersion(context, node, () => context.RNG.next());
        return r < probability;
    },
};
