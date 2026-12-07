import { IconVideo } from "@tabler/icons-react";
import { PerspectiveCamera } from "three";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";

export const PerspectiveCameraNode: NodeDefinition = {
    id: "3D/Camera/PerspectiveCamera",
    label: " Perspective Camera",
    description: "A 3d camera that display object in the distance smaller",
    icon: IconVideo,
    tags: [
        "3D"
    ],
    dataInputs: [
        Port.vector3("position"),
        Port.quaternion("rotation"),
        Port.number("fov", 60),
        Port.number("aspectRatio", 1)
    ],
    dataOutputs: [
        Port.object3d("out")
    ],
    settings: [],
    getData(portId, node, context) {
        const fov = context.getInputValueNumber(node, "fov");
        const aspectRatio = context.getInputValueNumber(node, "aspectRatio");
        const position = context.getInputValueVector3(node, "position");
        const rotation = context.getInputValueQuaternion(node, "rotation");
        const camera = readFromCacheWithVersion(context, node, () => {
            const self = new PerspectiveCamera(fov, aspectRatio);
            return self;
        })
        camera.position.set(...position);
        camera.quaternion.set(...rotation);
        camera.fov = fov;
        camera.aspect = aspectRatio;
        return camera;
    },
};
