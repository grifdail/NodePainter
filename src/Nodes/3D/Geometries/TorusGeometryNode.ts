import { IconTopologyFull } from "@tabler/icons-react";
import { TorusGeometry } from "three";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { Constraints } from "../../../Utils/ui/applyConstraints";

export const TorusGeometryNode: NodeDefinition = {
    id: "3D/Geometry/TorusGeometry",
    label: " Torus Mesh",
    description: "The geometry for a torus",
    icon: IconTopologyFull,
    tags: [
        "3D", "Mesh"
    ],
    dataInputs: [
        Port.number("radius", 1, [Constraints.Positive()]),
        Port.number("tubeRadius", 0.25, [Constraints.Positive()]),
        Port.number("radialSegment", 0.25, [Constraints.Integer(), Constraints.GreaterThan(2)]),
        Port.number("tubeSegment", 0.25, [Constraints.Integer(), Constraints.GreaterThan(2)]),
        Port.cacheId(),
        Port.Hidden.version(),
    ],
    dataOutputs: [
        Port.mesh("output")
    ],
    settings: [],
    getData(portId, node, context) {
        const radius = context.getInputValueNumber(node, "radius");
        const tubeRadius = context.getInputValueNumber(node, "tubeRadius");
        const radialSegment = context.getInputValueNumber(node, "radialSegment");
        const tubeSegment = context.getInputValueNumber(node, "tubeSegment");
        const geo = readFromCacheWithVersion(context, node, () => {
            const self = new TorusGeometry(radius, tubeRadius, radialSegment, tubeSegment);
            return self;
        }, `${radius} ${tubeRadius} ${radialSegment} ${tubeSegment}`)
        return geo;
    },
};
