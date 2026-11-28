import { PortConnection } from "../../../Types/PortConnection";

export function isPortVisible(p: PortConnection): unknown {
    return !p.hidden || p.hasConnection;
}
