import { IconBadge3d } from "@tabler/icons-react";
import { Object3D } from "three";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";
import { Vector3One } from "../../Utils/math/vectorUtils";

export const Transform3D: NodeDefinition = {
    id: "3D/Transform",
    label: "Transform 3D",
    description: "Transform a 3d model",
    icon: IconBadge3d,
    tags: ["3D"],
    dataInputs: [
        Port.object3d("object"),
        Port.vector3("position"),
        Port.vector3("dimension", Vector3One()),
        Port.quaternion("rotation"),
        Port.Hidden.cacheId(),
        Port.Hidden.version(),
    ],
    dataOutputs: [
        Port.object3d("object"),
    ],

    settings: [],
    getData(portId, node, context) {
        const mesh = context.getInputValue(node, "object", "object3d") as any;
        const rotation = context.getInputValueQuaternion(node, "rotation");
        const position = context.getInputValueVector3(node, "position");
        const dimension = context.getInputValueVector3(node, "dimension");
        const element = readFromCacheWithVersion(context, node, () => {
            const self = new Object3D();
            return self;
        })
        if (element.children[0] !== mesh) {
            if (element.children[0]) {
                element.remove(element.children[0]);
            }
            if (mesh) {
                element.add(mesh);
            }
        }
        element.position.set(...position);
        element.quaternion.set(...rotation);
        element.scale.set(...dimension);
        return element;
    },
};
