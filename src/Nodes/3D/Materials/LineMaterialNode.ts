
import { IconTexture } from "@tabler/icons-react";
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { toThreeColor, White } from "../../../Utils/math/colorUtils";
import { createMaterialSetting, toThreeSetting, updateTreeMaterial } from "./createMaterialSetting";



export const LineMaterialNode: NodeDefinition = {
    id: "3D/Material/LineMaterial",
    label: "Line Material",
    description: "Material for line with width and world space sizing",
    icon: IconTexture,
    tags: [
        "3D",
        "Material"
    ],
    dataInputs: [
        Port.color("color", White()),
        Port.number("lineWidth", 1),
        Port.bool("worldUnit", false),
        Port.Hidden.bool("dashed", false),
        Port.Hidden.number("dashSize", 0),
        Port.Hidden.number("gapSize", 0),
        Port.cacheId(),
        Port.Hidden.version(),
    ],
    dataOutputs: [
        {
            id: "out",
            type: "material",
            defaultValue: null
        }
    ],
    settings: [
        createMaterialSetting()
    ],
    getData(portId, node, context) {
        const color = context.getInputValueColor(node, "color");
        const lineWidth = context.getInputValueNumber(node, "lineWidth");
        const worldUnit = context.getInputValueBoolean(node, "worldUnit");
        const dashed = context.getInputValueBoolean(node, "dashed");
        const dashSize = context.getInputValueNumber(node, "dashSize");
        const gapSize = context.getInputValueNumber(node, "gapSize");
        const setting = node.settings.material;
        const element = readFromCacheWithVersion(context, node, () => {
            return new LineMaterial({ color: toThreeColor(color), worldUnits: worldUnit, linewidth: lineWidth, dashed, dashSize, gapSize, ...toThreeSetting(setting) });
        })
        element.color.set(toThreeColor(color));
        element.linewidth = lineWidth;
        element.worldUnits = worldUnit;
        element.dashed = dashed;
        element.dashSize = dashSize;
        element.gapSize = gapSize;
        updateTreeMaterial(element, setting);
        return element;
    },
};
