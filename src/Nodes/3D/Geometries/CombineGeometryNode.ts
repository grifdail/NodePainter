import { IconTopologyFull } from "@tabler/icons-react";
import { BufferGeometry, Scene } from "three";
import { ADDITION, Brush, DIFFERENCE, Evaluator, HOLLOW_INTERSECTION, HOLLOW_SUBTRACTION, INTERSECTION, REVERSE_SUBTRACTION, SUBTRACTION } from 'three-bvh-csg';
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";

const CSGOperationRecord = {
    addition: ADDITION,

    subtraction: SUBTRACTION,

    reverseSubtraction: REVERSE_SUBTRACTION,

    difference: DIFFERENCE,

    intersection: INTERSECTION,

    hollowSubtraction: HOLLOW_SUBTRACTION,

    hollowIntersection: HOLLOW_INTERSECTION,
};

export const CombineGeometryNode: NodeDefinition = {
    id: "3D/Geometry/CombineGeometry",
    label: "Combine Mesh",
    description: "Combine two mesh together",
    icon: IconTopologyFull,
    tags: [
        "3D",
        "Mesh"
    ],
    dataInputs: [
        Port.mesh("A"),
        Port.mesh("B"),
        Port.vector3("pos", [0, 0, 0]),
        Port.vector3("scale", [1, 1, 1]),
        Port.quaternion("rot"),
        Port.dropdown("operation", CSGOperationRecord),
        Port.Hidden.cacheId(0),
        Port.Hidden.version(),
    ],
    dataOutputs: [
        Port.mesh("output")
    ],
    settings: [],
    getData(portId, node, context) {
        const geo = readFromCacheWithVersion<[BufferGeometry | null, Brush, Brush, Evaluator, Brush]>(context, node, (prev) => {
            if (!prev) {
                const aMesh = context.getInputValueMesh(node, "A")

                const bMesh = context.getInputValueMesh(node, "B")
                if (!aMesh || !bMesh) {
                    return;
                }
                const scene = new Scene();
                const aBrush = new Brush(aMesh);
                const bBrush = new Brush(bMesh);
                scene.add(aBrush);
                scene.add(bBrush);

                const evaluator = new Evaluator();

                const target = new Brush();
                prev = [null, aBrush, bBrush, evaluator, target];
            }

            if (prev) {
                const [mesh, aBrush, bBrush, evaluator, target] = prev;

                const BPos = context.getInputValueVector3(node, "pos");
                const BScale = context.getInputValueVector3(node, "scale");
                const BRot = context.getInputValueQuaternion(node, "rot");

                const op = context.getInputValueNumber(node, "operation")


                bBrush.position.set(...BPos);
                bBrush.scale.set(...BScale);
                bBrush.quaternion.set(...BRot);
                bBrush.updateMatrixWorld();

                const result = evaluator.evaluate(aBrush, bBrush, op, target);
                return [result.geometry, aBrush, bBrush, evaluator, target]
            }
        })
        if (geo) {
            return geo[0];
        }

    },
};




