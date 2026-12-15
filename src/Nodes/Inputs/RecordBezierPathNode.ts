import { IconRoute } from "@tabler/icons-react";
import { BezierPathSetting } from "../../Components/Settings/BezierPathSetting";
import { NodeDefinitionWithOwnSetting } from "../../Types/NodeDefinition";
import { interpolateBezierPath, interpolateBezierPathDir, PathData } from "../../Types/PathData";
import { Port } from "../../Types/PortTypeGenerator";

export const RecordBezierPathNode: NodeDefinitionWithOwnSetting = {
    id: "Input/RecordBezierPath",
    label: "Record Bezier Path",
    description: "Replay a handdrawn bezier path",
    icon: IconRoute,
    tags: ["Input"],
    dataInputs: [
        Port.slider("pos", 0.5),
        Port.vector2("scale", [400, 400])],
    dataOutputs: [
        Port.vector2("pos"),
        Port.vector2("dir")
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

        const pp = portId === "dir" ? interpolateBezierPathDir(path, pos) : interpolateBezierPath(path, pos);
        return [pp[0] * scale[0], pp[1] * scale[1]];
    },
    SettingUI: BezierPathSetting.SettingUI,
    getSettingSize: BezierPathSetting.getSettingSize
};
