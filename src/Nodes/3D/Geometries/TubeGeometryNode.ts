import { IconCube, IconPlus } from "@tabler/icons-react";
import { Curve, TubeGeometry, Vector3 } from "three";
import { useTree } from "../../../Hooks/useTree";
import { NodeData } from "../../../Types/NodeData";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { applyConstraint, Constraints } from "../../../Utils/ui/applyConstraints";

const createIndexNode = ({ id, positionX, positionY }: NodeData): void => {
    setTimeout(() => {
        useTree.getState().createBlackboardNode(
            [
                {
                    key: `${id}-progress`,
                    type: "number",
                    id: "progress",
                },

            ],
            "Parametric geometry Index",
            positionX - 400,
            positionY,
            id
        );
    }, 10);
};

export const TubeGeometryNode: NodeDefinition = {
    id: "3D/Geometry/TubeGeometry",
    label: "Tube Mesh",
    icon: IconCube,
    description: "Create a 3D geometric based that follow a curve",
    featureLevel: 101,
    dataInputs: [
        Port.vector2("detail", [64, 8]),
        Port.number("radius", 1),
        Port.bool("closed", true),
        Port.vector3("curve"),
        Port.cacheId(),
        Port.version()
    ],
    dataOutputs: [Port.mesh("output")],
    tags: ["3D", "Geometry"],
    settings: [
        {
            id: "buttons",
            type: "button",
            button: {
                label: "Create index node",
                icon: IconPlus,
                onClick: createIndexNode,
            },
        },
    ],
    getData(portId, node, context) {
        let dimension = context.getInputValueVector2(node, "detail");
        dimension = applyConstraint(dimension, dimension, [Constraints.VecInteger(), Constraints.VecGreaterThan(1)]);
        const closed = context.getInputValueBoolean(node, "closed");
        const radius = context.getInputValueNumber(node, "radius");
        const geo = readFromCacheWithVersion(context, node, () => {

            context.pushIterationLevel()
            class CustomCurve extends Curve<Vector3> {
                static create() {
                    return new CustomCurve();
                }
                getPoint(t: number, optionalTarget = new Vector3()) {

                    context.blackboard[`${node.id}-progress`] = t;
                    const result = context.getInputValueVector3(node, "curve");
                    return optionalTarget.set(...result);
                }
            }
            const c = CustomCurve.create()
            const self = new TubeGeometry(c, dimension[0], radius, dimension[1], closed);
            context.popIterationLevel();

            return self;
        });

        return geo;
    }
};
