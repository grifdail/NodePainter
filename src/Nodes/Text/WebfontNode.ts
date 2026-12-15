import { IconFileText } from "@tabler/icons-react";
import { GoogleFontSetting } from "../../Components/Settings/GoogleFontSettingsComponents";
import { SettingGenerator } from "../../Components/Settings/SettingGenerator";
import { NodeDefinitionWithOwnSetting } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const WebFontNode: NodeDefinitionWithOwnSetting = {
    id: "Text/WebFont",
    label: "Web Font",
    description: "Return the lenght of the text",
    icon: IconFileText,
    tags: ["Text"],
    dataInputs: [],
    dataOutputs: [
        Port.string("font", "roboto")
    ],
    codeBlockType: "expression",
    settings: [
        SettingGenerator["own-setting"]("font", "roboto")
        //SettingGenerator["google-font"]("font", "roboto")
    ],
    getData: (portId, node, context) => {
        return context.getSetting(node, "font")
    },
    getSettingSize: GoogleFontSetting.getSettingSize,
    SettingUI: GoogleFontSetting.SettingUI
};
