import { IconPackageImport } from "@tabler/icons-react";
import { SettingGenerator } from "../../../Components/Settings/SettingGenerator";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";

export const DecomposeStruct: NodeDefinition = {
    id: "Technical/Struct/Decompose",
    description: "",
    IsUnique: false,
    hideInLibrary: true,
    icon: IconPackageImport,
    tags: [],
    dataInputs: [
        Port.struct()
    ],
    dataOutputs: [],
    settings: [
        SettingGenerator.bool("disable check", false, {
            tooltip: "If this is true, this node will result in an error if the input struct isn't of the valid type",
            isVisible(node, value, settingDef, nodeDef) {
                return node.settings.structId
            },
        })
    ],
    preventSnippet: true,
    getData: (portId, node, context) => {
        const input = context.getInputValue(node, "struct", "struct") as any;
        const port = node.dataOutputs[portId];

        if (node.settings.enforceCheck && input.__metaStructType !== node.settings.structId) {
            throw new Error(`Input of node ${node.id} is not of the right type`)
        }
        if (portId in input) {
            return input[portId];
        } else {
            console.warn(`Type ${portId} is missing in the passed struct of node ${node.id}`);
            return port.defaultValue;
        }
    },
};
