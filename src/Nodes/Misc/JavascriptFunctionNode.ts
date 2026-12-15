import { IconCode, IconCodeDots } from "@tabler/icons-react";
import { generateModalOwnSetting } from "../../Components/Settings/Generators/ModalSettingGenerator";
import { useJavascriptFunctionModal } from "../../Hooks/useJavascriptFunctionModal";
import { useTree } from "../../Hooks/useTree";
import { NodeDefinitionWithOwnSetting } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { readFromCacheStatic, readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";
import { createDefaultJavascriptFunction } from "../../Utils/JavascriptFunction/createDefaultJavascriptFunction";
import { evalFunction } from "../../Utils/JavascriptFunction/javascriptFunctionGlobalScope";

export const JavascriptFunctionNode: NodeDefinitionWithOwnSetting = {
    id: "Misc/JavascriptFunction",
    description: "Execute a javascript function",
    icon: IconCodeDots,
    tags: ["Misc"],
    preventSnippet: false,
    hideInLibrary: false,
    dataInputs: [
        Port.cacheId(),
        Port.version()
    ],
    dataOutputs: [],
    settings: [
        {
            id: "code",
            type: "own-setting",
            defaultValue: createDefaultJavascriptFunction(),
            onChange(node, newValue) {
                const tree = useTree.getState();
                tree.replaceInputs((t) => t.id === node.id, [Port.cacheId(), Port.version(), ...newValue.inputVariables]);
                tree.replaceOutput((t) => t.id === node.id, newValue.outputVariables);
            },
        },
    ],
    getData: (portId, node, context) => {

        const result = readFromCacheWithVersion(context, node, () => {
            const fn = readFromCacheStatic(context, node, "func", () => {
                const baseFn = evalFunction(node.settings.code.code);
                if (typeof (baseFn) !== "function") {
                    throw new Error(`Function in node id did not return a function`)
                }
                return baseFn;
            })

            const state = context.createFunctionContext(node);
            //State is an object {portId: {value: any, type: PortType}}
            // Therefore we need to convert it to raw {portId: any}
            const stateRaw = Object.entries(state).reduce((old, [key, value]) => ({ ...old, [key]: value.value }))

            const output = fn(stateRaw);
            return output;
        })


        if (!result[portId]) {
            throw new Error(`There's no variable named "${portId}" in the Javascript Function node.`);
        }
        return result[portId];
    },
    ...generateModalOwnSetting(({ node, onChange, value }) => {
        useJavascriptFunctionModal.getState().open(value, (newCodeBlock: any) => {
            onChange(newCodeBlock);
        })
    }, "Edit", IconCode)
};
