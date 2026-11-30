import { IconCircuitSwitchOpen } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { Port } from "../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";

const Direction = {
    Both: 0, Ascending: 1, Descending: 2
}

export const DetectThresholdNode: NodeDefinition = {
    id: "State/DetectThreshold",
    label: "Detect Threshold",
    icon: IconCircuitSwitchOpen,
    description: "Output true only on when the input number cross the target",

    dataInputs: [
        Port.number("in"),
        Port.number("target"),
        Port.Dropdown("direction", Direction),
        Port.Tick(),
        Port.Reset(),
        Port.CacheId()],
    dataOutputs: [Port.bool("out")],
    tags: ["State"],
    settings: [],
    getData(portId, node, context) {
        return readFromCacheWithVersion<[boolean, number]>(context, node, (previous) => {

            const current = context.getInputValueNumber(node, "in");
            const target = context.getInputValueNumber(node, "target");
            const direction = context.getInputValueNumber(node, "direction");
            if (previous === undefined) {
                previous = [false, current];
            }
            // eslint-disable-next-line react-hooks/rules-of-hooks

            const signPrevious = Math.sign(previous[1] - target);
            const signCurrent = Math.sign(current - target);
            if (signCurrent !== signPrevious) {
                if (direction === Direction.Both) {
                    return [true, current];
                }
                if (signPrevious === -1 && direction === Direction.Ascending) {
                    return [true, current];
                }
                if (signPrevious === 1 && direction === Direction.Descending) {
                    return [true, current];
                }
            }
            return [false, current];
        })[0]
    },
};
