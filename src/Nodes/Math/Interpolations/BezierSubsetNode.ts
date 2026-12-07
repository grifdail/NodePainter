import { IconVectorBezier2 } from "@tabler/icons-react";
import { inverseLerp } from "three/src/math/MathUtils.js";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { QuadraticBezierPoints } from "./SplitBezierNode";

export const BezierSubsetNode: NodeDefinition = {
    id: "Math/Interpolation/BezierSubset",
    description: "Return the control points for a subset of the Cubic Bezier Curve",
    icon: IconVectorBezier2,
    tags: ["Math"],
    dataInputs: [
        Port.number("tStart", 0.25),
        Port.number("tEnd", 0.75),
        Port.vector2("start", [100, 200]),
        Port.vector2("cp1", [200, 100]),
        Port.vector2("cp2", [200, 300]),
        Port.vector2("end", [300, 200])
    ],
    dataOutputs: [
        Port.vector2(["startOut", "start"]),
        Port.vector2(["cp1out", "cp1"]),
        Port.vector2(["cp2out", "cp2"]),
        Port.vector2(["endOut", "end"]),

    ],

    codeBlockType: "expression",
    settings: [],

    getData: (portId, data, context) => {
        const tStart = context.getInputValueNumber(data, "tStart");
        const tEnd = context.getInputValueNumber(data, "tEnd");
        const start = context.getInputValueVector2(data, "start");
        const cp1 = context.getInputValueVector2(data, "cp1");
        const cp2 = context.getInputValueVector2(data, "cp2");
        const end = context.getInputValueVector2(data, "end");
        const { ppp: startOut, pp2: halfCurveCP1, p3: halfCurveCP2 } = QuadraticBezierPoints(start, cp1, tStart, cp2, end);
        const { ppp: endOut, p1, pp1 } = QuadraticBezierPoints(startOut, halfCurveCP1, inverseLerp(tStart, 1, tEnd), halfCurveCP2, end);
        if (portId === "startOut") {
            return startOut;
        }
        if (portId === "cp1out") {
            return p1;
        }
        if (portId === "cp2out") {
            return pp1;
        }
        if (portId === "endOut") {
            return endOut;
        }

    },
};


