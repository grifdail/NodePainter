import { IconColorSwatch } from "@tabler/icons-react";
import { ColorPairingSetting } from "../../Components/Settings/ColorPairingSetting";
import { NodeDefinitionWithOwnSetting } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { ColorPairing } from "../../Types/vectorDataType";
import { Black, White } from "../../Utils/math/colorUtils";

export const ColorPairingNode: NodeDefinitionWithOwnSetting = {
    id: "Color/Pairing",
    label: "Color Pairing",
    description: "Use a color from a Pairing",
    icon: IconColorSwatch,
    tags: ["Color", "Array"],
    dataInputs: [],
    dataOutputs: [
        Port.color("A"),
        Port.color("B")],
    hideInLibrary: true,
    settings: [{ id: "pairing", type: "own-setting", defaultValue: [Black(), White()] }],
    getData: (portId, node, context) => {
        const pairing = context.getSetting<ColorPairing>(node, "pairing") || [[Black(), White()]]
        if (portId === "A") {
            return pairing[0]
        } else {
            return pairing[1]
        }
    },
    SettingUI: ColorPairingSetting.SettingUI,
    getSettingSize: ColorPairingSetting.getSettingSize
};