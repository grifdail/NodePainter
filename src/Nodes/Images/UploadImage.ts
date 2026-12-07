import { IconCameraUp } from "@tabler/icons-react";
import { ImageData } from "../../Types/ImageData";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";

export const UploadImage: NodeDefinition = {
    id: "Image/Upload",
    label: "Upload Image",
    icon: IconCameraUp,
    description: "Upload an image",
    tags: ["Image"],
    dataInputs: [],
    dataOutputs: [
        Port.image()
    ],
    settings: [{ id: "image", type: "image-upload" }],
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
};
