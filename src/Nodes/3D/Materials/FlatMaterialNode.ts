
import { IconTexture } from "@tabler/icons-react";
import { MeshBasicMaterial } from "three";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { toThreeColor, White } from "../../../Utils/math/colorUtils";
import { createMaterialSetting, toThreeSetting, updateTreeMaterial } from "./createMaterialSetting";



export const FlatMaterialNode: NodeDefinition = {
    id: "3D/Material/FlatMaterial",
    label: " Flat Material",
    description: "Render an object with solid color, ignoring light",
    icon: IconTexture,
    tags: [
        "3D",
        "Material"
    ],
    dataInputs: [
        Port.color("color", White()),
        Port.cacheId(),
        Port.Hidden.version(),
    ],
    dataOutputs: [
        Port.material("out")
    ],
    settings: [
        createMaterialSetting()
    ],
    getData(portId, node, context) {
        const color = context.getInputValueColor(node, "color");
        const setting = node.settings.material;
        const element = readFromCacheWithVersion(context, node, () => {
            return new MeshBasicMaterial({ color: toThreeColor(color), ...toThreeSetting(setting) });
        })
        element.color.set(toThreeColor(color));
        updateTreeMaterial(element, setting);
        return element;
    },
};
