import { IconArrowsShuffle, IconSphere } from "@tabler/icons-react";
import { DoubleIconGen } from "../../Components/Generics/DoubleIcon";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";

export const OnSphereNode: NodeDefinition = {
    id: "Random/OnSphere",
    label: "Random on Sphere",
    description: "A random value on the surface of a sphere, consistant across frames",
    icon: DoubleIconGen(IconArrowsShuffle, IconSphere),
    tags: ["Random"],
    dataInputs: [
        Port.cacheId(),
        Port.Hidden.version(),
    ],
    dataOutputs: [
        Port.vector3("value")
    ],
    settings: [],
    getData: (portId, node, context) => {
        const value = readFromCacheWithVersion<[number, number]>(context, node, () => [context.RNG.next(), context.RNG.next()]);
        const [rx, ry] = value;
        // https://mathworld.wolfram.com/SpherePointPicking.html
        const theta = rx * Math.PI * 2;
        const u = ry * 2 - 1;
        const c = Math.sqrt(1 - u * u);

        return [c * Math.cos(theta), u, c * Math.sin(theta)];
    },
};
