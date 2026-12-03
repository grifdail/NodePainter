import { IconTopologyFull } from "@tabler/icons-react";
import { BoxGeometry, EdgesGeometry } from "three";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";

export const BoxLineGeometryNode: NodeDefinition = {
    id: "3D/Geometry/BoxLineGeometry",
    label: "Box Lines Geometry",
    description: "The geometry for the edge of a simple box, mean to be use with LineSegments",
    icon: IconTopologyFull,
    tags: [
        "3D",
        "Geometry"
    ],
    dataInputs: [
        Port.Hidden.CacheId(0),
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
            const box = new BoxGeometry(1, 1, 1);
            const edge = new EdgesGeometry(box);
            const line2 = new LineSegmentsGeometry();
            line2.fromEdgesGeometry(edge);
            return line2;

        })

        return geo;
    },
};




