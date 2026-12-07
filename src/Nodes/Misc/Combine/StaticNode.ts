import { IconArrowMerge, IconPlus } from "@tabler/icons-react";
import { Object3D } from "three";
import { NodeData } from "../../../Types/NodeData";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { PortType } from "../../../Types/PortType";
import { PortTypeDefinitions } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { convertTypeValue } from "../../../Utils/graph/execution/convertTypeValue";
import { createPortConnection } from "../../../Utils/graph/modification/createPortConnection";
import { update3DGroupChildren } from "./LoopNode";

const addNewPort = (node: NodeData) => {
    const type = node.selectedType;
    const count = validInputPort(node).length + 1;
    node.dataInputs[`object-${count}`] = createPortConnection({
        id: `object-${count}`,
        type: type,
        defaultValue: PortTypeDefinitions[type].createDefaultValue(),
    });
};

export const StaticNode: NodeDefinition = {
    id: "Misc/Combine/Static",
    label: "Combine",
    icon: IconArrowMerge,
    featureLevel: 101,
    description: "Compose an object from multiple object",
    dataInputs: [
        Port.drawing2d("object-1"),
        Port.drawing2d("object-2"),
        Port.Hidden.cacheId()
    ],
    dataOutputs: [
        Port.drawing2d("out")
    ],
    tags: ["Misc"],
    settings: [
        {
            id: "buttons",
            type: "button",
            button: {
                label: "Add new port",
                icon: IconPlus,
                onClick: addNewPort,
            },
        },
    ],
    availableTypes: ["drawing2d", "object3d"],
    onChangeType(node: NodeData, type: PortType) {
        Object.keys(node.dataInputs).forEach((key) => {
            if (key === "cache-id") {
                return;
            }
            node.dataInputs[key].ownValue = convertTypeValue(node.dataInputs[key].ownValue, node.dataInputs[key].type, type);
            node.dataInputs[key].type = type;
        });
        Object.keys(node.dataOutputs).forEach((key) => {
            node.dataOutputs[key].type = type;
        });
    },
    hasOutput(output, def) {
        return def.availableTypes?.includes(output) ? output : null;
    },
    hasInput(input, def) {
        return def.availableTypes?.includes(input) ? input : null;
    },
    getData(portId, node, context) {
        const validInput = validInputPort(node)
        if (node.selectedType === "drawing2d") {
            context.pushIterationLevel()
            const entries = validInput.map((item) => {
                context.incrementIterationIndex();
                return context.getInputValueDrawing(node, item);
            });

            context.popIterationLevel();
            return () => {
                entries.forEach((fn) => fn());
            };
        } else {
            context.pushIterationLevel()
            const newChildren = Object.fromEntries(validInputPort(node)
                .map((key) => {
                    context.incrementIterationIndex();
                    return context.getInputValue(node, key, "object3d") as Object3D
                })
                .filter((item: any) => item)
                .map(a => [a.id, a]));
            context.popIterationLevel();
            return update3DGroupChildren(context, node, newChildren);
        }
    },
    contextMenu: {
        "Add a port": addNewPort,
        "Remove last port": (node) => {
            const entries = validInputPort(node);
            if (entries.length > 1) {
                const key = entries[entries.length - 1];
                delete node.dataInputs[key];
            }
        },
    },
};
function validInputPort(node: NodeData) {
    return Object.keys(node.dataInputs).filter(key => key !== "cache-id");
}

