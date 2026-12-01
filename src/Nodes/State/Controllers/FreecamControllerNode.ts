import { IconDeviceGamepad2, IconVideo } from "@tabler/icons-react";
import { Vector3 as TVector3 } from "three";
import { DoubleIconGen } from "../../../Components/Generics/DoubleIcon";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { Vector2 } from "../../../Types/vectorDataType";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { clamp } from "../../../Utils/math/clamp01";
import { eulerToTQuat } from "../../../Utils/math/quaternionUtils";
import { trueMod } from "../../../Utils/math/trueMod";
import { vectorAddition, vectorScale } from "../../../Utils/math/vectorUtils";
import { CameraControllerState, cameraControllerStateToPort } from "../../../Utils/misc/CameraControllerState";

export const FreecamControllerNode: NodeDefinition = {
    id: "State/Controller/FreecamController",
    label: "Freecam Controller",
    icon: DoubleIconGen(IconDeviceGamepad2, IconVideo),
    description: "Simulate a free movement camera",

    dataInputs: [//
        Port.vector2("cameraInput"),
        Port.vector3("movementInput"),
        Port.vector3("startPosition", [0, 0, 0]),
        Port.vector2("startRotation", [0, 0], "Euler angle around vertical and horizontal axis"),
        Port.vector2("cameraSensibility", [1, 1]),
        Port.number("movementSpeed", 1),
        Port.Tick(),
        Port.Reset(),
        Port.CacheId()],
    dataOutputs: [Port.vector3("position"), Port.quaternion("rotation")],
    tags: ["State"],
    settings: [],
    getData(portId, node, context) {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const result = readFromCacheWithVersion<CameraControllerState>(context, node, (previous) => {

            const cameraInput = context.getInputValueVector2(node, "cameraInput");
            const movementInput = context.getInputValueVector3(node, "movementInput");
            const cameraSensibility = context.getInputValueVector2(node, "cameraSensibility");
            const movementSpeed = context.getInputValueNumber(node, "movementSpeed");


            if (previous === undefined) {
                previous = {
                    position: context.getInputValueVector3(node, "startPosition"),
                    euler: context.getInputValueVector2(node, "startRotation")
                };
            }

            //Update rotation
            var newEuler: Vector2 = [
                trueMod(previous.euler[0] - cameraInput[0] * cameraSensibility[0] * context.deltaTime, Math.PI * 2),
                clamp(previous.euler[1] - cameraInput[1] * cameraSensibility[1] * context.deltaTime, -Math.PI / 2, Math.PI / 2),
            ]
            var newQuat = eulerToTQuat([newEuler[1], newEuler[0], 0], "YXZ")

            //Update movement
            var forward = new TVector3(movementInput[0], movementInput[1], -movementInput[2]).applyQuaternion(newQuat)
            var newPosition = vectorAddition(
                previous.position,
                vectorScale(
                    forward.toArray(),
                    context.deltaTime * movementSpeed
                )
            )

            return {
                position: newPosition,
                euler: newEuler
            }

        })
        return cameraControllerStateToPort(result, portId)

    }


};

