import { IconArrowsShuffle, IconSphere } from "@tabler/icons-react";
import { DoubleIconGen } from "../../Components/Generics/DoubleIcon";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";

export const InsideSphereNode: NodeDefinition = {
    id: "Random/InsideSphere",
    label: "Random Inside Sphere",
    description: "A random value uniformely distributed inside a sphere, consistant across frames",
    icon: DoubleIconGen(IconArrowsShuffle, IconSphere),
    tags: ["Random"],
    dataInputs: [
        Port.cacheId(),
        Port.Hidden.version()
    ],
    dataOutputs: [Port.vector3("value")],
    settings: [],
    getData: (portId, node, context) => {
        const [rx, ry, rz] = readFromCacheWithVersion(context, node, () => [context.RNG.next(), context.RNG.next(), context.RNG.next()]);

        // https://karthikkaranth.me/blog/generating-random-points-in-a-sphere/
        const theta = rx * Math.PI * 2;
        const u = ry * 2 - 1;
        const c = Math.sqrt(1 - u * u);
        const r = Math.cbrt(rz);

        return [c * Math.cos(theta) * r, u * r, c * Math.sin(theta) * r];
    },
};
