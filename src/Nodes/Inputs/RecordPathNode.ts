import { IconRoute } from "@tabler/icons-react";
import { PathSetting } from "../../Components/Settings/PathSetting";
import { NodeDefinitionWithOwnSetting } from "../../Types/NodeDefinition";
import { interpolatePath, PathData } from "../../Types/PathData";
import { Port } from "../../Types/PortTypeGenerator";

export const RecordPathNode: NodeDefinitionWithOwnSetting = {
    id: "Input/RecordPath",
    label: "Record Path",
    description: "Replay a handdrawn path",
    icon: IconRoute,
    tags: ["Input"],
    dataInputs: [
        Port.slider("pos", 0),
        Port.vector2("scale", [400, 400])
    ],
    dataOutputs: [
        Port.vector2("out")
    ],
    settings: [
        {
            id: "path",
            type: "own-setting",
            defaultValue: []
        },
    ],
    getData: (portId, node, context) => {
        const path = node.settings["path"] as PathData;
        const pos = context.getInputValueNumber(node, "pos");
        const scale = context.getInputValueVector2(node, "scale");
        const pp = interpolatePath(path, pos);
        return [pp[0] * scale[0], pp[1] * scale[1]];
    },
    SettingUI: PathSetting.SettingUI,
    getSettingSize: PathSetting.getSettingSize
};
