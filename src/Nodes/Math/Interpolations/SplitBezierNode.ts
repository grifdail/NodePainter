import { IconVectorBezier2 } from "@tabler/icons-react";
import { Vector2 } from "@use-gesture/react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { vectorLerp } from "../../../Utils/math/vectorUtils";

export const SplitBezierNode: NodeDefinition = {
    id: "Math/Interpolation/SplitBezier",
    description: "Given a Cubic Bezier curve and an interpolation point return control point that draw 2 bezier curve that match the original",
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
        Port.vector2("cp1out", [100, 200]),
        Port.vector2("cp2out", [200, 100]),
        Port.vector2("cp3out", [200, 300]),
        Port.vector2("cp4out", [300, 200]),
        Port.vector2("point")
    ],
    codeBlockType: "expression",
    settings: [],
    getData: (portId, data, context) => {
        const t = context.getInputValueNumber(data, "t");
        const start = context.getInputValueVector2(data, "start");
        const cp1 = context.getInputValueVector2(data, "cp1");
        const cp2 = context.getInputValueVector2(data, "cp2");
        const end = context.getInputValueVector2(data, "end");
        const { ppp, p1, pp1, pp2, p3 } = QuadraticBezierPoints(start, cp1, t, cp2, end);
        if (portId === "point") {
            return ppp;
        }
        if (portId === "cp1out") {
            return p1;
        }
        if (portId === "cp2out") {
            return pp1;
        }
        if (portId === "cp3out") {
            return pp2;
        }
        if (portId === "cp4out") {
            return p3;
        }

    },
};
export function QuadraticBezierPoints(start: Vector2, cp1: Vector2, t: number, cp2: Vector2, end: Vector2) {
    const p1 = vectorLerp(start, cp1, t);
    const p2 = vectorLerp(cp1, cp2, t);
    const p3 = vectorLerp(cp2, end, t);
    const pp1 = vectorLerp(p1, p2, t);
    const pp2 = vectorLerp(p2, p3, t);
    const ppp = vectorLerp(pp1, pp2, t);
    return { ppp, p1, pp1, pp2, p3 };
}

