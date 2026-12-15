import { IconEaseInOut } from "@tabler/icons-react";
import { EnvelopeSetting } from "../../../Components/Settings/EnvelopeSetting";
import { createDefaultEnvelope, EnvelopeData, interpolateEnvelope } from "../../../Types/EnvelopeData";
import { NodeDefinitionWithOwnSetting } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";

export const EnvelopeNode: NodeDefinitionWithOwnSetting = {
    id: "Math/Interpolation/Envelope",
    label: "Envelope",
    alias: "Curve",
    description: "Transform the value betwen 0 & 1 passed in to match the shape.",
    icon: IconEaseInOut,
    tags: ["Math"],
    dataInputs: [{ id: "pos", type: "number", defaultValue: 0 }],
    dataOutputs: [
        Port.number("value"),
    ],
    settings: [
        {
            id: "envelope",
            type: "own-setting",
            defaultValue: createDefaultEnvelope(),
        },
    ],
    getData: (portId, node, context) => {
        const envelope = node.settings["envelope"] as EnvelopeData;
        const pos = context.getInputValueNumber(node, "pos");
        return interpolateEnvelope(envelope, pos);
    },
    SettingUI: EnvelopeSetting.SettingUI,
    getSettingSize: EnvelopeSetting.getSettingSize
};
