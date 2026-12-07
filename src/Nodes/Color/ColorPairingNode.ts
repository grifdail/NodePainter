import { IconColorSwatch } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { ColorPairing } from "../../Types/vectorDataType";
import { Black, White } from "../../Utils/math/colorUtils";

export const ColorPairingNode: NodeDefinition = {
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
    settings: [{ id: "pairing", type: "color-pairing", defaultValue: [Black(), White()] }],
    getData: (portId, node, context) => {
        const pairing = context.getSetting<ColorPairing>(node, "pairing") || [[Black(), White()]]
        if (portId === "A") {
            return pairing[0]
        } else {
            return pairing[1]
        }
    },
};