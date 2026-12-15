import { IconColorFilter } from "@tabler/icons-react";
import { GradientSetting } from "../../../Components/Settings/GradientSetting";
import { NodeDefinitionWithOwnSetting } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { createDefaultGradient } from "../../../Types/vectorDataType";

export const GradientNode: NodeDefinitionWithOwnSetting = {
    id: "Color/Gradient/Gradient",
    description: "Create a manualy defined gradient",
    icon: IconColorFilter,
    tags: ["Color"],
    dataInputs: [],
    dataOutputs: [
        Port.gradient()
    ],
    settings: [
        { id: "gradient", type: "own-setting", defaultValue: createDefaultGradient() }
    ],
    getData: (portId, node, context) => {
        return node.settings.gradient;
    },
    getSettingSize: GradientSetting.getSettingSize,
    SettingUI: GradientSetting.SettingUI

};
