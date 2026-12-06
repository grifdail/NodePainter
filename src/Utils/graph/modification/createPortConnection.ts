import { PortConnection } from "../../../Types/PortConnection";
import { PortDefinition } from "../../../Types/PortDefinition";

export function createPortConnection(def: PortDefinition): PortConnection {
    return {
        id: def.id,
        type: def.type,
        ownValue: structuredClone(def.defaultValue),
        hasConnection: false,
        connectedNode: null,
        connectedPort: null,
        label: def.label,
        constrains: def.constrains,
        tooltip: def.tooltip,
        hidden: def.hidden,
        options: def.options,
        altenateInput: def.alternateInput,
    };
}
