import { IconCameraUp } from "@tabler/icons-react";
import { ImageUploadSetting } from "../../Components/Settings/ImageUploadSetting";
import { ImageData } from "../../Types/ImageData";
import { NodeDefinitionWithOwnSetting } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const UploadImage: NodeDefinitionWithOwnSetting = {
    id: "Image/Upload",
    label: "Upload Image",
    icon: IconCameraUp,
    description: "Upload an image",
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
    ...ImageUploadSetting
};
