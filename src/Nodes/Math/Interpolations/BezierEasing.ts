import { IconEaseInOut } from "@tabler/icons-react";
import bezier from "bezier-easing";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { createVector2, Vector2 } from "../../../Types/vectorDataType";
import { checkPortIsUnconnected } from "../../../Utils/graph/view/NodeUtils";
import { Constraints } from "../../../Utils/ui/applyConstraints";

export const BezierEasingNode: NodeDefinition = {
    id: "Math/Interpolation/BezierEasing",
    tags: ["Math"],
    icon: IconEaseInOut,
    description: "Apply an easing function defined by a bezier curve and controls points",
    dataInputs: [
        Port.number("input"),
        Port.vector2("cp1", createVector2(0.3, 0), [Constraints.VectorComponentConstrain([[Constraints.Clamp01()], []])]),
        Port.vector2("cp2", createVector2(0.7, 1), [Constraints.VectorComponentConstrain([[Constraints.Clamp01()], []])])
    ],
    dataOutputs: [
        Port.number("result")
    ],

    settings: [
        {
            type: "curve-preview",
            id: "preview",
            isVisible(node) {
                return checkPortIsUnconnected(["cp1", "cp2"], node)
            },
            height: 100,
            getValue(t, node) {
                const cp1 = node.dataInputs.cp1.ownValue as Vector2;
                const cp2 = node.dataInputs.cp2.ownValue as Vector2;
                const easing = bezier(cp1[0], cp1[1], cp2[0], cp2[1]);
                return easing(t);
            }
        }
    ],

    getData: (portId, node, context) => {
        const input = context.getInputValueNumber(node, "input");
        const cp1 = context.getInputValueVector2(node, "cp1");
        const cp2 = context.getInputValueVector2(node, "cp2");
        const easing = bezier(cp1[0], cp1[1], cp2[0], cp2[1]);
        return easing(input);
    },
};
