import { IconTopologyFull } from "@tabler/icons-react";
import { OctahedronGeometry } from "three";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { Constraints } from "../../../Utils/ui/applyConstraints";

export const OctahedronGeometryNode: NodeDefinition = {
    id: "3D/Geometry/OctahedronGeometry",
    label: "Octahedron Geometry",
    description: "The geometry for a regular polyhedron with 6 vertice and 8 face",
    icon: IconTopologyFull,
    tags: [
        "3D",
        "Geometry"
    ],
    dataInputs: [
        Port.number("detail", 0, [Constraints.Integer(), Constraints.Positive()]),
        Port.CacheId(),
        Port.Hidden.Version(),
    ],
    dataOutputs: [
        {
            id: "output",
            type: "mesh",
            defaultValue: null
        }
    ],
    settings: [],
    getData(portId, node, context) {
        const detail = context.getInputValueNumber(node, "detail");
        const geo = readFromCacheWithVersion(context, node, () => {
            const self = new OctahedronGeometry(1, Math.floor(detail));
            return self;
        }, `${Math.floor(detail)}`)
        return geo;
    },
};
