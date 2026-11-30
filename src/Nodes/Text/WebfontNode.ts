import { IconFileText } from "@tabler/icons-react";
import { SettingGenerator } from "../../Components/Settings/SettingGenerator";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const WebFontNode: NodeDefinition = {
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
        SettingGenerator["google-font"]("font", "roboto")
    ],
    getData: (portId, node, context) => {
        return context.getSetting(node, "font")
    },
};
