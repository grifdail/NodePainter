import { IconTopologyFull } from "@tabler/icons-react";
import { BoxGeometry } from "three";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";

export const BoxGeometryNode: NodeDefinition = {
    id: "3D/Geometry/BoxGeometry",
    label: "Box Mesh",
    description: "The geometry for a simple box",
    icon: IconTopologyFull,
    tags: [
        "3D",
        "Mesh"
    ],
    dataInputs: [
        Port.Hidden.vector3("scale", [1, 1, 1]),
        Port.Hidden.vector3("details", [1, 1, 1]),
        Port.Hidden.cacheId(0),
        Port.Hidden.version(),
    ],
    dataOutputs: [
        Port.mesh("output")
    ],
    settings: [],
    getData(portId, node, context) {
        const geo = readFromCacheWithVersion(context, node, () => {
            const scale = context.getInputValueVector3(node, "scale");
            const details = context.getInputValueVector3(node, "details");
            return new BoxGeometry(...scale, ...details)
        })
        return geo;
    },
};




