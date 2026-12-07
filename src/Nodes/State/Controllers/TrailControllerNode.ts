import { IconDeviceGamepad2, IconVideo } from "@tabler/icons-react";
import { DoubleIconGen } from "../../../Components/Generics/DoubleIcon";
import { SettingGenerator } from "../../../Components/Settings/SettingGenerator";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../../Utils/graph/definition/changeTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { Constraints } from "../../../Utils/ui/applyConstraints";

export const TrailControllerNode: NodeDefinition = {
    id: "State/Controller/TrailController",
    icon: DoubleIconGen(IconDeviceGamepad2, IconVideo),
    description: "Store a number of previous value",

    dataInputs: [//
        Port.vector2("target"),
        Port.reset(),
        Port.tick(),
        Port.reset(),
        Port.cacheId()],
    dataOutputs: [
        Port["array-vector2"]("trail")
    ],
    tags: ["State"],
    settings: [
        SettingGenerator.number("count", 10, { constrains: [Constraints.Integer(), Constraints.GreaterThan(1)] }),
    ],
    ...generateOnChangeType(portTypesWithTags(["common"], ["array"]), ["target"], [], [], ["trail"]),
    getData(portId, node, context) {

        return readFromCacheWithVersion<any[]>(context, node, (current) => {
            current ||= [];
            const target = context.getInputValue(node, "target", node.dataInputs.target.type);
            const count = node.settings.count;
            const n = [target, ...current]
            return n.length > count ? n.slice(0, count) : n;
        })

    },
};

