import { IconVectorBezier2 } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { createVector2 } from "../../../Types/vectorDataType";

export const EvaluateBezierNode: NodeDefinition = {
    id: "Math/Interpolation/EvaluateBezier",
    description: "Evaluate a position on a bezier curve",
    icon: IconVectorBezier2,
    tags: ["Math"],
    dataInputs: [
        Port.slider("t", 0.5),
        Port.vector2("start", [100, 200]),
        Port.vector2("cp1", [200, 100]),
        Port.vector2("cp2", [200, 300]),
        Port.vector2("end", [300, 200]),
    ],
    dataOutputs: [
        Port.vector2("point"),
        Port.vector2("tangent"),
    ],
    codeBlockType: "expression",
    settings: [],
    getData: (portId, data, context) => {
        const t = context.getInputValueNumber(data, "t");
        const start = context.getInputValueVector(data, "start");
        const p1 = context.getInputValueVector(data, "cp1");
        const p2 = context.getInputValueVector(data, "cp2");
        const end = context.getInputValueVector(data, "end");
        if (portId === "point") {
            return createVector2(context.p5.bezierPoint(start[0], p1[0], p2[0], end[0], t), context.p5.bezierPoint(start[1], p1[1], p2[1], end[1], t));
        }
        if (portId === "tangent") {
            return createVector2(context.p5.bezierTangent(start[0], p1[0], p2[0], end[0], t), context.p5.bezierTangent(start[1], p1[1], p2[1], end[1], t));
        }
    },
};
