import { IconTopologyFull } from "@tabler/icons-react";
import { CapsuleGeometry } from "three";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";

export const CapsuleGeometryNode: NodeDefinition = {
    id: "3D/Geometry/CapsuleGeometry",
    label: "Capsule Mesh",
    description: "The geometry for a Capsule",
    icon: IconTopologyFull,
    tags: [
        "3D", "Mesh"
    ],
    dataInputs: [
        Port.number("height"),
        Port.vector3("details"),
        Port.cacheId(0),
        Port.Hidden.version(),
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
            const height = context.getInputValueNumber(node, "height");
            const details = context.getInputValueVector3(node, "details");
            const self = new CapsuleGeometry(1, height, details[0], details[2], details[1]);
            return self;
        })
        return geo;
    },
};
