import { IconBadge3d } from "@tabler/icons-react";
import { BufferGeometry, Mesh } from "three";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";
import { Vector3One } from "../../Utils/math/vectorUtils";
import { processMaterial } from "./Materials/createMaterialSetting";

export const RenderModel: NodeDefinition = {
    id: "3D/Model/Mesh",
    label: "Render Model",
    description: "Render a 3D Model based on a mesh and a material",
    icon: IconBadge3d,
    tags: ["3D"],
    dataInputs: [
        Port.mesh(),
        Port.material(),
        Port.vector3("position"),
        Port.vector3("dimension", Vector3One()),
        Port.quaternion("rotation"),
        Port.Hidden.cacheId(),
        Port.Hidden.version(),
    ],
    dataOutputs: [
        {
            id: "object",
            type: "object3d",
            defaultValue: null,
        },
    ],

    settings: [],
    getData(portId, node, context) {
        const material = processMaterial(context.getInputValueMaterial(node, "material"), context, node);
        const mesh = context.getInputValueMesh(node, "mesh") as BufferGeometry;
        const rotation = context.getInputValueQuaternion(node, "rotation");
        const position = context.getInputValueVector3(node, "position");
        const dimension = context.getInputValueVector3(node, "dimension");
        const element = readFromCacheWithVersion(context, node, () => {
            const self = new Mesh(undefined, undefined);
            return self;
        })
        if (material !== element.material && material) {
            element.material = material || undefined;
        }
        if (mesh !== element.geometry && mesh) {
            element.geometry = mesh || undefined;
        }
        element.position.set(...position);
        element.quaternion.set(...rotation);
        element.scale.set(...dimension);
        return element;
    },
};
