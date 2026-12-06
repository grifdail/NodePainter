import { IconArrowsShuffle, IconSphere } from "@tabler/icons-react";
import { DoubleIconGen } from "../../Components/Generics/DoubleIcon";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";

export const InsideCircleNode: NodeDefinition = {
    id: "Random/InsideCircle",
    label: "Random inside Circle",
    description: "A random value uniformely distributed inside a circle, consistant across frames",
    icon: DoubleIconGen(IconArrowsShuffle, IconSphere),
    tags: ["Random"],
    dataInputs: [
        Port.CacheId(),
        Port.Hidden.Version()
    ],
    dataOutputs: [Port.vector2("value")],
    settings: [],
    getData: (portId, node, context) => {
        const value = readFromCacheWithVersion(context, node, () => [context.RNG.next(), context.RNG.next()]);
        const [rx, ry] = value;
        const r = Math.sqrt(ry);
        const c = rx * Math.PI * 2;
        return [Math.cos(c) * r, Math.sin(c) * r];
    },
};
