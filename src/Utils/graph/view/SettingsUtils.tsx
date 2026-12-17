import { NodeData } from "../../../Types/NodeData";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { SettingDefinition } from "../../../Types/SettingDefinition";

export function getVisibleSettings(nodeDefinition: NodeDefinition, node: NodeData, settingsValue: Record<string, any>): SettingDefinition[] {
    return nodeDefinition.settings.filter(settings => !settings.isVisible || settings.isVisible(node, settingsValue[settings.id], settings, nodeDefinition));
}

export function getAllSettingValue(nodeDefinition: NodeDefinition, node: NodeData, globalSettings: { [key: string]: any; }): Record<string, any> {
    return nodeDefinition.settings.reduce((old, settingDef, i) => {
        const value: any = getSettingValue(node, settingDef, globalSettings);
        return { ...old, [settingDef.id]: value };
    }, {}) as Record<string, any>;
}

export function getSettingValue(node: NodeData, settingDef: SettingDefinition, globalSettings: { [key: string]: any; }) {
    let value: any = node.settings[settingDef.id];
    if (settingDef.globalKey) {
        value = globalSettings[settingDef.globalKey];

    }
    if (value === undefined && "defaultValue" in settingDef) {
        value = structuredClone(settingDef.defaultValue);
    }
    return value;
}

