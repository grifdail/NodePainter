import { IconArrowBigRightFilled, IconDeviceGamepad2 } from "@tabler/icons-react";
import { DoubleIconGen } from "../../../Components/Generics/DoubleIcon";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { Vector } from "../../../Types/vectorDataType";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { enforceCorrectVectorTypeForNode } from "../../../Utils/graph/execution/enforceCorrectVectorTypeForNode";
import { vectorAddition, vectorLimitMagnitude, vectorScale, vectorSubstraction } from "../../../Utils/math/vectorUtils";

export const SpringController: NodeDefinition = {
    id: "State/Controller/SpringController",
    icon: DoubleIconGen(IconDeviceGamepad2, IconArrowBigRightFilled),
    description: "Simulate moving toward a target like a spring",

    dataInputs: [//
        Port.vector2("target"),
        Port.number("velocityScale", 1),
        Port.number("stiffness", 0.5),
        Port.number("damping", 0.5),
        Port.number("maxVelocity", 99999999999),
        Port.vector2("startPosition"),
        Port.Tick(),
        Port.Reset(),
        Port.CacheId()],
    dataOutputs: [Port.vector3("position")],
    tags: ["State"],
    settings: [],
    ...generateOnChangeType(portTypesWithTags(["vector", "common"], ["array"]), ["startPosition", "target"], ["position"]),
    getData(portId, node, context) {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        var result = readFromCacheWithVersion<Record<string, any>>(context, node, (previous) => {
            if (!previous) {
                previous = {
                    position: context.getInputValueVector(node, "startPosition"),
                    velocity: context.getInputValueVector(node, "startPosition").map(a => 0) as Vector
                }
            }
            const target = context.getInputValueVector(node, "target");
            const deltaTime = context.deltaTime;
            const velocityScale = context.getInputValueNumber(node, "velocityScale");
            const stiffness = context.getInputValueNumber(node, "stiffness");
            const damping = context.getInputValueNumber(node, "damping");
            const maxVelocity = context.getInputValueNumber(node, "maxVelocity");

            const delta = vectorSubstraction(target, previous.position);
            const acceleration = vectorScale(delta, stiffness * deltaTime);
            const nextVelocity = vectorLimitMagnitude(vectorScale(vectorAddition(previous.velocity, vectorScale(acceleration, deltaTime)), Math.pow(damping, deltaTime)), maxVelocity)
            const nextPosition = vectorAddition(previous.position, vectorScale(nextVelocity, velocityScale * deltaTime))

            return {
                position: nextPosition as Vector,
                velocity: nextVelocity as Vector,
            }
        })

        return enforceCorrectVectorTypeForNode(node, result[portId])
    },
};
