import { IconKeyframes } from "@tabler/icons-react";
import { openAnimationSequenceModal } from "../../Actions/navigationAction";
import { generateModalOwnSetting } from "../../Components/Settings/Generators/ModalSettingGenerator";
import { useTree } from "../../Hooks/useTree";
import { NodeDefinitionWithOwnSetting } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { AnimationSequenceData } from "../../Utils/animationSequence/AnimationSequenceData";
import { AnimationSequenceRunner, createAnimationSequenceRunner } from "../../Utils/animationSequence/createAnimationSequenceRunner";
import { createDefaultAnimationSequence } from "../../Utils/animationSequence/createDefaultAnimationSequence";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";

export const AnimationSequenceNode: NodeDefinitionWithOwnSetting = {
    id: "Misc/AnimationSequence",
    description: "Define an series of animation that define some properties",
    icon: IconKeyframes,
    tags: ["Misc"],
    preventSnippet: false,
    hideInLibrary: false,
    dataInputs: [
        Port.tick(),
        Port.cacheId(),
        Port.reset()
    ],
    dataOutputs: [],
    settings: [
        {
            id: "animation",
            type: "own-setting",
            defaultValue: createDefaultAnimationSequence(),
            onChange(node, newValue) {
                const data = newValue as AnimationSequenceData;
                const tree = useTree.getState();
                tree.replaceInputs((t) => t.id === node.id, [...AnimationSequenceNode.dataInputs, ...data.inputVariables, ...data.properties]);
                tree.replaceOutput((t) => t.id === node.id, data.properties);
            },
        },
        { id: "loop", type: "bool", tooltip: "Should the animation play again once it's finished ?", defaultValue: true },
    ],
    getData: (portId, node, context) => {
        const [result] = readFromCacheWithVersion<[Record<string, any>, AnimationSequenceRunner]>(context, node, (previous) => {
            const inputs = context.createFunctionContext(node);
            const runner = previous ? previous[1] : createAnimationSequenceRunner(node.settings.animation as AnimationSequenceData, inputs, node);
            const result = runner(inputs, context.deltaTime);
            return [result, runner];

        })




        if (!result[portId]) {
            throw new Error(`There's no property named "${portId}" in the animation sequence.`);
        }
        return result[portId].value;
    },
    ...generateModalOwnSetting(({ node }) => openAnimationSequenceModal(node.id))
};

