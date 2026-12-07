import { IconArrowsShuffle } from "@tabler/icons-react";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { PortTypeDefinitions, portTypesWithProperty } from "../../Types/PortTypeDefinitions";
import { Port } from "../../Types/PortTypeGenerator";
import { generateOnChangeType } from "../../Utils/graph/definition/changeTypeGenerator";
import { readFromCacheWithVersion } from "../../Utils/graph/execution/blackboardCache";
import { enforceCorrectVectorTypeForNode } from "../../Utils/graph/execution/enforceCorrectVectorTypeForNode";

export const RandomNode: NodeDefinition = {
    id: "Random/Value",
    label: "Random Value",
    description: "A random value, consistant across frames",
    icon: IconArrowsShuffle,
    tags: ["Random"],
    dataInputs: [
        Port.cacheId(),
        Port.Hidden.version()
    ],
    dataOutputs: [
        Port.number("value")
    ],
    settings: [],
    ...generateOnChangeType(portTypesWithProperty("vectorLength"), [], ["value"]),
    getData: (portId, node, context) => {
        const value = readFromCacheWithVersion(context, node, () =>
            enforceCorrectVectorTypeForNode(
                node,
                Array.from(Array(PortTypeDefinitions[node.selectedType].vectorLength).keys()).map(() => context.RNG.next())
            )
        );

        return value;
    },
};
