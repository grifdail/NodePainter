import { IconTopologyFull } from "@tabler/icons-react";
import { SphereGeometry } from "three";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { Constraints } from "../../../Utils/ui/applyConstraints";

export const SphereGeometryNode: NodeDefinition = {
    id: "3D/Geometry/SphereGeometry",
    label: " Sphere Mesh",
    description: "The geometry for a sphere",
    icon: IconTopologyFull,
    tags: [
        "3D", "Mesh"
    ],
    dataInputs: [
        Port.vector2("detail", [24, 24], [Constraints.VecInteger(), Constraints.VecGreaterThan(3)]),
        Port.cacheId(),
        Port.Hidden.version(),
    ],
    dataOutputs: [
        Port.mesh("output")
    ],
    settings: [],
    getData(portId, node, context) {
        const detail = context.getInputValueVector2(node, "detail");
        const geo = readFromCacheWithVersion(context, node, () => {
            const self = new SphereGeometry(1, Math.floor(detail[0]), Math.floor(detail[1]));
            return self;
        }, `${Math.floor(detail[0])} - ${Math.floor(detail[1])} `)
        return geo;
    },
};
