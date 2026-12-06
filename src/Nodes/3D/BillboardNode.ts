import { IconBadge3d } from "@tabler/icons-react";
import { Matrix4, Quaternion, Vector3 as TVector3 } from "three";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { createVector3, Vector3 } from "../../Types/vectorDataType";
import { toQuaternion } from "../../Utils/math/quaternionUtils";
import { CAMERA_3D_TRANSFORM } from "./Render3D";

const m = new Matrix4();

const BillboardType = {
    CopyCamera: 0,
    YUp: 1,
    TowardCamera: 2
}


export const BillBoardNode: NodeDefinition = {
    id: "3D/Billboard",
    description: "Return a 3d rotation that always face the camera",
    icon: IconBadge3d,
    tags: ["3D"],
    dataInputs: [
        Port.vector3("position"),
        Port.dropdown("type", BillboardType)
    ],
    dataOutputs: [
        {
            id: "rotation",
            type: "quaternion",
            defaultValue: [0, 0, 0, 1],
        },
    ],

    settings: [],
    getData(portId, node, context) {
        const position = context.getInputValueVector3(node, "position");
        const setting = context.getInputValueNumber(node, "type");;
        if (setting === BillboardType.CopyCamera) {
            return context.blackboard[CAMERA_3D_TRANSFORM]?.rotation
        }
        const camPos = context.blackboard[CAMERA_3D_TRANSFORM]?.position as Vector3 || createVector3();
        if (setting === BillboardType.YUp) {
            position[1] = camPos[1]
        }
        m.lookAt(new TVector3(...position), new TVector3(...camPos), new TVector3(0, 1, 0));
        const tq = new Quaternion().setFromRotationMatrix(m);
        return toQuaternion(tq);
    },
};