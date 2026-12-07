import { IconTexture } from "@tabler/icons-react";
import { MeshPhongMaterial } from "three";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { Black, toThreeColor, White } from "../../../Utils/math/colorUtils";
import { createMaterialSetting, toThreeSetting, updateTreeMaterial } from "./createMaterialSetting";


export const PhongMaterialNode: NodeDefinition = {
    id: "3D/Material/PhongMaterial",
    label: " Phong Material",
    description: "Render an object with a very basic light model and specular reflection",
    icon: IconTexture,
    tags: [
        "3D",
        "Material"
    ],
    dataInputs: [
        Port.color("color", White()),
        Port.color("emissive", Black()),
        Port.color("specular", White()),
        Port.number("shininess", 30),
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
        const emissive = context.getInputValueColor(node, "emissive");
        const specular = context.getInputValueColor(node, "specular");
        const shininess = context.getInputValueNumber(node, "shininess");
        const setting = node.settings.material;
        const element = readFromCacheWithVersion(context, node, () => {
            return new MeshPhongMaterial({ color: toThreeColor(color), emissive: toThreeColor(emissive), specular: toThreeColor(specular), shininess, ...toThreeSetting(setting) });
        })
        element.color.set(toThreeColor(color));
        element.emissive.set(toThreeColor(emissive));
        element.specular.set(toThreeColor(specular));
        element.shininess = shininess;
        updateTreeMaterial(element, setting);
        return element;
    }
};