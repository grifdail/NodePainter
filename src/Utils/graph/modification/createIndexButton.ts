import { IconPlus } from "@tabler/icons-react";
import { useTree } from "../../../Hooks/useTree";
import { NodeData } from "../../../Types/NodeData";
import { PortDefinition } from "../../../Types/PortDefinition";
import { ButtonSettingDefinition } from "../../../Types/SettingDefinition";

export function createIndexButton(name: string, ports: PortDefinition[]): ButtonSettingDefinition {


    const createIndexNode = ({ id, positionX, positionY }: NodeData) => {
        setTimeout(() => {
            useTree.getState().createBlackboardNode(
                ports.map(p => ({
                    key: `${id}-${p.id}`,
                    type: p.type,
                    id: p.id,
                    label: p.label
                })),

                "Parametric geometry Index",
                positionX - 400,
                positionY,
                id
            );
        }, 10);
    };


    return {
        id: "buttons",
        type: "button",
        button: {
            label: "Create index node",
            icon: IconPlus,
            onClick: createIndexNode,
        },
    }
}