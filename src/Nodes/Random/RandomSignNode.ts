import { IconArrowsShuffle } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";

export const RandomSignNode: NodeDefinition = {
    id: "Random/Sign",
    label: "Random Sign",
    description: "return either -1 or 1",
    icon: IconArrowsShuffle,
    tags: ["Random"],
    dataInputs: [
        Port.cacheId(),
        Port.Hidden.version()
    ],
    dataOutputs: [{ id: "sign", type: "number", defaultValue: 1 }],

    settings: [],
    getData: (portId, node, context) => {
        const r = readFromCacheWithVersion(context, node, () => context.RNG.next() >= 0.5 ? -1 : 1);
        return r;
    },
};



