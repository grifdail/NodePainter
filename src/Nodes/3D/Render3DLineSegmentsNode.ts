import { IconBadge3d } from "@tabler/icons-react";
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";
import { processMaterial } from "./Materials/createMaterialSetting";


export const Render3DLineSegments: NodeDefinition = {
    id: "3D/Model/LineSegments",
    label: "Render 3D Lines segments",
    description: "Render multiple lines, require",
    icon: IconBadge3d,
    tags: ["3D"],
    dataInputs: [
        Port.vector3("position", [0, 0, 0]),
        Port.vector3("dimension", [1, 1, 1]),
        Port.quaternion("rotation"),
        Port.mesh("geometry"),
        Port.material("material"),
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
        const material = processMaterial(context.getInputValueMaterial(node, "material"), context, node, true) as LineMaterial;
        const geometry = context.getInputValueMesh(node, "geometry") as LineSegmentsGeometry;
        const rotation = context.getInputValueQuaternion(node, "rotation");
        const position = context.getInputValueVector3(node, "position");
        const dimension = context.getInputValueVector3(node, "dimension");
        const element = readFromCacheWithVersion(context, node, () => {
            const self = new LineSegments2(geometry, material);
            return self;
        })

        if (material !== element.material && material) {
            element.material = material || undefined;
        }
        if (geometry !== element.geometry && geometry) {
            element.geometry = geometry || undefined;
        }
        element.position.set(...position);
        element.quaternion.set(...rotation);
        element.scale.set(...dimension);
        return element;
    },
};
