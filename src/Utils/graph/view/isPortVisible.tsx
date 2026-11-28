import { PortConnection } from "../../../Types/PortConnection";
import { PortDefinition } from "../../../Types/PortDefinition";

export function isPortVisible(p: PortConnection | PortDefinition): unknown {
    return !p.hidden || ("hasConnection" in p && p.hasConnection);
}
