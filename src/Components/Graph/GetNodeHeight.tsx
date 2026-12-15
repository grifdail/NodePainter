import { NodeData } from "../../Types/NodeData";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { SettingDefinition } from "../../Types/SettingDefinition";
import { isPortVisible } from "../../Utils/graph/view/isPortVisible";
import { SettingComponents } from "../Settings/SettingsComponents";
import { NODE_HEADER_HEIGHT, PORT_HEIGHT_WITH_SPACING, NODE_FOOTER_HEIGHT } from "./NodeVisualConst";

export function GetNodeHeight(node: NodeData, typeDef: NodeDefinition, settingsValue?: Record<string, any>) {

    const inputCount = Object.values(node.dataInputs).filter(isPortVisible).length;
    const outputCount = Object.values(node.dataOutputs).filter(isPortVisible).length;
    if (settingsValue === undefined) {
        settingsValue = node.settings;
    }
    const sumSetting = typeDef.settings.reduce((prev, def) => prev + getSettingHeight(node, typeDef, settingsValue[def.id], def), 0);
    return NODE_HEADER_HEIGHT + PORT_HEIGHT_WITH_SPACING * (inputCount + outputCount) + NODE_FOOTER_HEIGHT + sumSetting + typeDef.settings.length * 2;
}

export function getSettingHeight(node: NodeData, nodeDef: NodeDefinition, value: any, settings: SettingDefinition) {
    if (settings.isVisible) {
        if (!settings.isVisible(node, value, settings, nodeDef)) {
            return 0;
        }
    }
    return SettingComponents[settings.type].getSettingSize(value, settings as any, node, nodeDef);
}