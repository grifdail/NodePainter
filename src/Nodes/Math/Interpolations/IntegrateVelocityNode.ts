import { IconTrendingDown3 } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { enforceCorrectVectorTypeForNode } from "../../../Utils/graph/execution/enforceCorrectVectorTypeForNode";
import { vectorAddition, vectorScale } from "../../../Utils/math/vectorUtils";

export const IntegrateVelocityNode: NodeDefinition = {
    id: "Math/Interpolation/IntegrateVelocity",
    tags: ["Math"],
    icon: IconTrendingDown3,
    description: "Simulate the application of a force and return the next position and velocity",
    featureLevel: 10,
    dataInputs: [
        Port.number("position", 0),
        Port.number("velocity", -1),
        Port.number("acceleration", 1),
        Port.number("velocityScale", 0),
        Port.number("decelerationRate", 1),
        Port.number("deltaTime", 1)
    ],
    dataOutputs: [
        Port.number("next-position"),
        Port.number("next-velocity"),
    ],
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["common", "spatial"]), ["position", "acceleration", "velocity"], ["next-position", "next-velocity"]),
    getData: (portId, node, context) => {
        const decelerationRate = context.getInputValueNumber(node, "decelerationRate");
        const velocityScale = context.getInputValueNumber(node, "velocityScale");
        const acceleration = context.getInputValueVector(node, "acceleration");
        const position = context.getInputValueVector(node, "position");
        const velocity = context.getInputValueVector(node, "velocity");
        const deltaTime = context.getInputValueNumber(node, "deltaTime");

        if (portId === "next-position") {
            return enforceCorrectVectorTypeForNode(node, vectorAddition(position, vectorScale(velocity, velocityScale * deltaTime)));
        } else {
            return enforceCorrectVectorTypeForNode(node, vectorScale(vectorAddition(velocity, vectorScale(acceleration, deltaTime)), Math.pow(decelerationRate, deltaTime)));
        }
    },
};
