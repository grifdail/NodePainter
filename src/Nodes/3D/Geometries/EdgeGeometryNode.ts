import { IconTopologyFull } from "@tabler/icons-react";
import { EdgesGeometry } from "three";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";

export const EdgeGeometryNode: NodeDefinition = {
    id: "3D/Geometry/EdgeGeometry",
    label: "Edge Geometry",
    description: "Compute a geometry for the edge of the mesh",
    icon: IconTopologyFull,
    tags: [
        "3D",
        "Geometry"
    ],
    dataInputs: [
        Port.mesh("geometry"),
        Port.number("cutoff", 1),
        Port.CacheId(0),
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
        const geo = readFromCacheWithVersion(context, node, () => {
            const geometry = context.getInputValueMesh(node, "geometry");
            const angle = context.getInputValueNumber(node, "cutoff");
            if (!geometry) {
                return;
            }
            const edge = new EdgesGeometry(geometry, angle);
            const line2 = new LineSegmentsGeometry();
            line2.fromEdgesGeometry(edge);
            return line2;

        })

        return geo;
    },
};




