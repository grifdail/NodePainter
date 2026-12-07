import { IconTopologyFull } from "@tabler/icons-react";
import { CylinderGeometry } from "three";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { Constraints } from "../../../Utils/ui/applyConstraints";

export const CylinderGeometryNode: NodeDefinition = {
    id: "3D/Geometry/CylinderGeometry",
    label: " Cylinder Mesh",
    description: "The geometry for a cylinder",
    icon: IconTopologyFull,
    tags: [
        "3D", "Mesh"
    ],
    dataInputs: [
        Port.number("side", 6, [Constraints.Integer(), Constraints.GreaterThan(3)]),
        Port.slider("ratio", 0.5),
        Port.cacheId(),
        Port.Hidden.version(),
    ],
    dataOutputs: [
        Port.mesh("output")
    ],
    settings: [],
    getData(portId, node, context) {
        const side = context.getInputValueNumber(node, "side");
        const ratio = context.getInputValueNumber(node, "ratio");
        const geo = readFromCacheWithVersion(context, node, () => {
            const tr = 1 / Math.max(ratio, 1 - ratio);
            const self = new CylinderGeometry(ratio * tr, (1 - ratio) * tr, 1, side);
            return self;
        }, `${side} ${ratio}`)
        return geo;
    },
};
