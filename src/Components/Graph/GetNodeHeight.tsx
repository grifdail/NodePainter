import { NodeData } from "../../Types/NodeData";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { isPortVisible } from "../../Utils/graph/view/isPortVisible";
import { SettingComponents } from "../Settings/SettingsComponents";
import { NODE_HEADER_HEIGHT, PORT_HEIGHT_WITH_SPACING, NODE_FOOTER_HEIGHT } from "./NodeVisualConst";

export function GetNodeHeight(node: NodeData, typeDef: NodeDefinition, settingsValue?: Record<string, any>) {

    const inputCount = Object.values(node.dataInputs).filter(isPortVisible).length;
    const outputCount = Object.values(node.dataOutputs).filter(isPortVisible).length;
    if (settingsValue === undefined) {
        settingsValue = node.settings;
    }
    const sumSetting = typeDef.settings.reduce((prev, def) => prev + SettingComponents[def.type].getSize(settingsValue[def.id], def as any, node), 0);
    return NODE_HEADER_HEIGHT + PORT_HEIGHT_WITH_SPACING * (inputCount + outputCount) + NODE_FOOTER_HEIGHT + sumSetting + typeDef.settings.length * 2;
}
