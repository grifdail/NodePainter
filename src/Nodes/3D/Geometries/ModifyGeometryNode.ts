import { IconTopologyFull } from "@tabler/icons-react";
import { BufferGeometry } from "three";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { createIndexButton } from "../../../Utils/graph/modification/createIndexButton";



export const ModifyGeometryNode: NodeDefinition = {
    id: "3D/Geometry/ModifyGeometry",
    label: "Modify Mesh",
    description: "Modify a mesh",
    icon: IconTopologyFull,
    tags: [
        "3D",
        "Mesh"
    ],
    dataInputs: [
        Port.mesh("source"),
        Port.vector3("position", [0, 0, 0]),
        Port.vector2("uv", [0, 0]),
        Port.vector3("normal", [0, 0, 0]),
        Port.Hidden.cacheId(0),
        Port.Hidden.version(),
    ],
    dataOutputs: [
        Port.mesh("output")
    ],
    settings: [
        createIndexButton("Modify Mesh", [
            Port.number("index"),
            Port.vector3("position", [0, 0, 0]),
            Port.vector2("uv", [0, 0]),
            Port.vector3("normal", [0, 0, 0]),
        ])
    ],
    getData(portId, node, context) {
        const geo = readFromCacheWithVersion<BufferGeometry>(context, node, (prev) => {
            const source = context.getInputValueMesh(node, "source");
            if (source) {
                const clone = source.clone();
                context.pushIterationLevel();
                const position = clone.getAttribute("position")
                const uv = clone.getAttribute("uv")
                const normal = clone.getAttribute("normal")
                for (let i = 0; i < position.count; i++) {
                    const pposition = [position.getX(i), position.getY(i), position.getZ(i)];
                    const puv = [uv.getX(i), uv.getY(i)];
                    const pnormal = [normal.getX(i), normal.getY(i), normal.getZ(i)];
                    context.setIterationIndex(i);
                    context.blackboard[`${node.id}-position`] = pposition;
                    context.blackboard[`${node.id}-uv`] = puv;
                    context.blackboard[`${node.id}-normal`] = pnormal;
                    context.blackboard[`${node.id}-index`] = i;
                    const rposition = context.getInputValueVector3(node, "position");
                    const ruv = context.getInputValueVector2(node, "uv");
                    const rnormal = context.getInputValueVector3(node, "normal");
                    position.setXYZ(i, ...rposition);
                    uv.setXY(i, ...ruv);
                    normal.setXYZ(i, ...rnormal);

                }
                context.popIterationLevel();
                return clone;
            }

        })
        return geo;


    },
};




