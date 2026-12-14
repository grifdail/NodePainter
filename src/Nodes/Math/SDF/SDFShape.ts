import { IconLine } from "@tabler/icons-react";
import { SettingGenerator } from "../../../Components/Settings/SettingGenerator";
import { useTree } from "../../../Hooks/useTree";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { PortDefinition } from "../../../Types/PortDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { createVector2, createVector3, Vector2 } from "../../../Types/vectorDataType";
import { clamp } from "../../../Utils/math/clamp01";
import { vector2Rotate, vectorAbsolute, vectorAddScalar, vectorDotProduct, vectorMagnitude, vectorMax, vectorMultiplication, vectorScale, vectorSquareMagnitude, vectorSubstraction } from "../../../Utils/math/vectorUtils";

const { abs, sign, sqrt, min, max, round } = Math;

type ShapeData = {
    inputs: PortDefinition[],
    f: (p: Vector2, ...args: any[]) => number
}
const Shapes: Record<string, ShapeData> = {
    Circle: {
        inputs: [
            Port.number("radius", 0.1)
        ],
        f: function (p: Vector2, radius: number): number {
            return vectorMagnitude(p) - radius;
        }
    },
    Box: {
        inputs: [
            Port.vector2("dim", [0.5, 0.5])
        ],
        f: function (p: Vector2, b: Vector2): number {
            const d = vectorSubstraction(vectorAbsolute(p), b);
            return vectorMagnitude(vectorMax(d, [0, 0])) + Math.min(Math.max(d[0], d[1]), 0.0);
        }
    },
    Rhombus: {
        inputs: [
            Port.vector2("dim", [0.5, 0.5])
        ],
        f: function (p: Vector2, b: Vector2): number {
            b = [b[0], -b[1]];
            p = vectorAbsolute(p);
            const h = clamp((vectorDotProduct(b, p) + b[1] * b[1]) / vectorDotProduct(b, b), 0.0, 1.0);
            p = vectorSubstraction(p, vectorMultiplication(b, createVector2(h, h - 1.0)));
            return vectorMagnitude(p) * Math.sign(p[0]);
        }
    },
    Segment: {
        inputs: [
            Port.vector2("a", [0.5, 0.5]),
            Port.vector2("b", [0.5, 0.5]),
        ],
        f: function (p: Vector2, a: Vector2, b: Vector2): number {
            const pa = vectorSubstraction(p, a);
            const ba = vectorSubstraction(b, a);
            const h = clamp(vectorDotProduct(pa, ba) / vectorDotProduct(ba, ba), 0.0, 1.0);
            return vectorMagnitude(vectorScale(vectorSubstraction(pa, ba), h));
        }
    },
    EquilateralTriangle: {
        inputs: [
            Port.number("radius", 0.1)
        ],
        f: function (p: Vector2, r: number): number {
            const k = Math.sqrt(3.0);
            p[0] = Math.abs(p[0]) - r;
            p[1] = p[1] + r / k;
            if (p[0] + k * p[1] > 0.0) {
                p = vectorScale(createVector2(p[0] - k * p[1], -k * p[0] - p[1]), 0.5)
            };
            p[0] -= clamp(p[0], -2.0 * r, 0.0);
            return -vectorMagnitude(p) * Math.sign(p[1]);
        }
    },
    Pentagram: {
        inputs: [
            Port.number("radius", 0.1)
        ],
        f: function (p: Vector2, r: number): number {
            const k1x = 0.809016994; // cos(π/ 5) = ¼(√5+1)
            const k2x = 0.309016994; // sin(π/10) = ¼(√5-1)
            const k1y = 0.587785252; // sin(π/ 5) = ¼√(10-2√5)
            const k2y = 0.951056516; // cos(π/10) = ¼√(10+2√5)
            const k1z = 0.726542528; // tan(π/ 5) = √(5-2√5)
            const v1 = createVector2(k1x, -k1y);
            const v2 = createVector2(-k1x, -k1y);
            const v3 = createVector2(k2x, -k2y);

            p[0] = abs(p[0]);
            p = vectorSubstraction(p, vectorScale(v1, 2.0 * max(vectorDotProduct(v1, p), 0.0)));
            p = vectorSubstraction(p, vectorScale(v2, 2.0 * max(vectorDotProduct(v2, p), 0.0)));
            p = [abs(p[0]), p[1] - r];
            return vectorMagnitude(vectorSubstraction(p, vectorScale(v3, clamp(vectorDotProduct(p, v3), 0.0, k1z * r))))
                * sign(p[1] * v3[0] - p[0] * v3[1]);
        }
    },
    CoolS: {
        inputs: [],
        f: (p: Vector2): number => {
            const six = (p[1] < 0.0) ? -p[0] : p[0];
            p = [abs(p[0]), abs(p[1]) - 0.2];
            const rex = p[0] - min(round(p[0] / 0.4), 0.4);
            const aby = abs(p[1] - 0.2) - 0.6;

            let d = vectorSquareMagnitude(vectorAddScalar(createVector2(six, -p[1]), - clamp(0.5 * (six - p[1]), 0.0, 0.2)));
            d = min(d, vectorSquareMagnitude(vectorAddScalar(createVector2(p[0], -aby), - clamp(0.5 * (p[0] - aby), 0.0, 0.4))));
            d = min(d, vectorSquareMagnitude(createVector2(rex, p[1] - clamp(p[1], 0.0, 0.4))));

            const s = 2.0 * p[0] + aby + abs(aby + 0.4) - 0.4;
            return sqrt(d) * sign(s);
        }
    },
    Heart: {
        inputs: [],
        f: (p: Vector2): number => {
            p = [abs(p[0]), p[1]];

            if (p[1] + p[0] > 1.0)
                return sqrt(vectorSquareMagnitude(vectorSubstraction(p, createVector2(0.25, 0.75)))) - sqrt(2.0) / 4.0;
            return sqrt(min(vectorSquareMagnitude(vectorSubstraction(p, createVector2(0.00, 1.00))),
                vectorSquareMagnitude(vectorAddScalar(p, 0.5 * max(p[0] + p[1], 0.0))))) * sign(p[0] - p[1]);
        }
    },
    Vesica: {
        inputs: [
            Port.number("width", 0.1),
            Port.number("height", 0.1)
        ],
        f: (p: Vector2, w: number, h: number): number => {
            const d = 0.5 * (w * w - h * h) / h;
            p = vectorAbsolute(p);
            const c = (w * p[1] < d * (p[0] - w)) ? createVector3(0.0, w, 0.0) : createVector3(-d, 0.0, d + h);
            return vectorMagnitude([p[0] - c[1], p[1] - c[0]]) - c[2];
        }
    }
}

const BasePorts = [
    Port.vector2("pos", createVector2(0, 0)),
    Port.vector2("center", [0.5, 0.5]),
    Port.number("angle", 0),
    Port.number("scale", 0),
]

export const SDFShapeNode: NodeDefinition = {
    id: "Math/SDF/Shape",
    label: "SDF 2d Shape",
    description: "Return the signed distance from the point to a shape",
    icon: IconLine,
    featureLevel: 0,
    tags: ["Math", "Geometry", "SDF"],
    dataInputs: [
        ...BasePorts

    ],
    dataOutputs: [
        Port.number("out"),

    ],
    settings: [
        SettingGenerator.dropdown("shape", "Circle", {
            options: Object.keys(Shapes),
            onChange(node, newValue, oldValue, definitions, nodeDef) {
                const n = Shapes[newValue];
                if (n) {
                    const newPorts = [...BasePorts, ...n.inputs]
                    useTree.getState().replaceInputs(n => n.id === node.id, newPorts)
                }
            },
        })
    ],
    codeBlockType: "expression",
    getData: (portId, node, context) => {
        const pos = context.getInputValueVector2(node, "pos");
        const center = context.getInputValueVector2(node, "center");
        const scale = context.getInputValueNumber(node, "scale");
        const angle = context.getInputValueNumber(node, "angle");

        const p = createVector2((center[0] - pos[0]) * scale, (center[1] - pos[1]) * scale);
        const pr = vector2Rotate(p, angle)
        const n = Shapes[node.settings.shape];
        if (n) {
            const args = n.inputs.map(i => context.getInputValue(node, i.id, i.type));
            return n.f(pr, ...args) / scale;
        } else {
            return 0;
        }

    },
};
