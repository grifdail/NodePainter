import { IconLine } from "@tabler/icons-react";
import { BoundingBox } from "../../../Types/BoundingBox";
import { BoundingBox3d } from "../../../Types/BoundingBox3d";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { Vector2, Vector3 } from "../../../Types/vectorDataType";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";


export const BoundingBoxNode: NodeDefinition = {
    id: "Math/Geometry/BoundingBox",
    alias: "BoundingBox",
    description: "Compute the axis oriented bounding box of a set of points",
    icon: IconLine,
    featureLevel: 50,
    tags: ["Math", "Geometry"],
    dataInputs: [
        Port["array-vector2"]("points", []),

    ],
    dataOutputs: [
        Port.vector2("center"),
        Port.vector2("dimension"),
    ],
    settings: [],
    codeBlockType: "expression",
    ...generateOnChangeType(["vector2", "vector3"], [], ["center", "dimension"], ["points"]),
    getData: (portId, node, context) => {
        const points = context.getInputValueVectorArray(node, "points");
        if (node.selectedType === "vector2") {
            const bb = BoundingBox.fromPoint(points as Vector2[]);
            if (portId === "center") {
                return bb.center()
            } else {
                return [bb.width(), bb.height()];
            }
        } else {
            const bb = BoundingBox3d.fromPoint(points as Vector3[]);
            if (portId === "center") {
                return bb.center()
            } else {
                return [bb.width(), bb.height(), bb.depth()];
            }
        }


    },

};
