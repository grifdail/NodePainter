import { IconBrush } from "@tabler/icons-react";
import { generateModalOwnSetting } from "../../Components/Settings/Generators/ModalSettingGenerator";
import { usePainting } from "../../Hooks/usePainting";
import { ImageData } from "../../Types/ImageData";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const PaintImage: NodeDefinition = {
    id: "Image/PaintImage",
    label: "Paint Image",
    icon: IconBrush,
    description: "Paint an image directly",
    tags: ["Image"],
    dataInputs: [],
    dataOutputs: [
        Port.image()
    ],
    settings: [{ id: "image", type: "own-setting" }],
    getData(portId, data, context) {
        if (data.settings.image != null) {
            const key = `${data.id}-image-cache`;
            if (!context.blackboard[key]) {
                const img = new ImageData({ url: data.settings.image });
                context.blackboard[key] = img;
                return img;
            } else {
                return context.blackboard[key];
            }
        }

        return;
    },
    ...generateModalOwnSetting(({ value, onChange }) => {
        usePainting.getState().open(value, onChange)
    }, "Paint", IconBrush)
};
