import { IconColorSwatch } from "@tabler/icons-react";
import { PaletteSetting } from "../../Components/Settings/PaletteSetting";
import { useTree } from "../../Hooks/useTree";
import { NodeData } from "../../Types/NodeData";
import { ContextMenuData, NodeDefinitionWithOwnSetting } from "../../Types/NodeDefinition";
import { PortDefinition } from "../../Types/PortDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { ColorPalette } from "../../Types/vectorDataType";
import { Black, White } from "../../Utils/math/colorUtils";

const BASE_COLOR_PORT: PortDefinition = Port["array-color"]("color");

export const PaletteNode: NodeDefinitionWithOwnSetting = {
    id: "Color/Palette",
    label: "Palette",
    description: "Pick a color from a palette",
    icon: IconColorSwatch,
    tags: ["Color", "Array"],
    dataInputs: [],
    dataOutputs: [
        BASE_COLOR_PORT,
    ],
    settings: [{
        id: "palette", type: "own-setting", defaultValue: [Black(), White()], onChange(node, newValue, oldValue, definitions) {

            refreshPort(newValue, node);
        },
    }],
    getData: (portId, node, context) => {
        const palette = context.getSetting<ColorPalette>(node, "palette");
        if (portId === "color") {
            return palette
        } else {
            return palette[parseInt(portId) % palette.length]
        }
    },
    contextMenu(node) {
        const ctx: ContextMenuData = {}

        ctx["refresh Port"] = (baseNode) => {
            const id = baseNode.id;
            setTimeout(() => {
                const tree = useTree.getState();
                const node = tree.nodes[id]
                refreshPort(node.settings.palette, node)
            }, 0)
        }


        return ctx;

    },
    ...PaletteSetting
};
function refreshPort(newValue: any, node: NodeData) {

    const data = newValue as ColorPalette;
    const tree = useTree.getState();
    const newPort = data.map((color, index) => {
        const t: PortDefinition = {
            id: index.toString(),
            label: `color-${index}`,
            type: "color",
            defaultValue: color
        };
        return t;
    });

    tree.replaceOutput((t) => t.id === node.id, [BASE_COLOR_PORT, ...newPort]);
}

