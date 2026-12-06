import { IconArrowsShuffle } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";
import { Constraints } from "../../Utils/ui/applyConstraints";

export const IntNode: NodeDefinition = {
    id: "Random/Int",
    label: "Random Integer",
    description: "A random value between two integer",
    icon: IconArrowsShuffle,
    tags: ["Random"],
    dataInputs: [
        {
            id: "min",
            type: "number",
            defaultValue: 0,
            constrains: [Constraints.Integer()],
        },
        {
            id: "max",
            type: "number",
            defaultValue: 6,
            constrains: [Constraints.Integer()],
        },
        Port.cacheId(),
        Port.Hidden.version()
    ],
    dataOutputs: [{ id: "value", type: "number", defaultValue: 0 }],

    settings: [],
    getData: (portId, node, context) => {
        const min = context.getInputValueNumber(node, "min");
        const max = context.getInputValueNumber(node, "max");
        const r = readFromCacheWithVersion(context, node, () => context.RNG.next());
        return Math.floor(r * (max - min) + min);
    },
};
