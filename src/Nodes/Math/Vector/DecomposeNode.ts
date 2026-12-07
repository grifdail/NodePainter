import { IconArrowUpRightCircle, IconMathXy } from "@tabler/icons-react";
import { DoubleIconGen } from "../../../Components/Generics/DoubleIcon";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { PortTypeDefinitions, portTypesWithProperty } from "../../../Types/PortTypeDefinitions";
import { Port } from "../../../Types/PortTypeGenerator";
import { convertTypeValue } from "../../../Utils/graph/execution/convertTypeValue";
import { generateShaderCodeFromNodeData } from "../../../Utils/graph/execution/generateShaderCodeFromNodeData";

export const DecomposeNode: NodeDefinition = {
    id: "Math/Vector/Decompose",
    alias: "split",
    label: "Decompose Vector",
    description: "split a vector or a number into its individual components",
    icon: DoubleIconGen(IconMathXy, IconArrowUpRightCircle),
    tags: ["Vector"],
    dataInputs: [
        Port.vector2("vec"),
    ],
    dataOutputs: [
        Port.number("0"),
        Port.number("1"),
    ],

    settings: [],
    availableTypes: portTypesWithProperty("componentNames"),
    onChangeType(node, type) {
        const count = { vector2: 2, vector3: 3, vector4: 4, color: 4 }[type as string] as number;
        for (let i = 0; i < 4; i++) {
            if (i >= count) {
                if (node.dataOutputs[i.toString()] !== undefined) {
                    delete node.dataOutputs[i.toString()];
                }
            } else {
                let port = node.dataOutputs[i.toString()];
                if (port === undefined) {
                    port = {
                        id: i.toString(),
                        type: "number",
                        defaultValue: 0,
                        label: "w",
                    };
                    node.dataOutputs[i.toString()] = port;
                }
                const source = PortTypeDefinitions[type].componentNames || [];
                port.label = source[i];
            }
        }

        node.dataInputs["vec"].ownValue = convertTypeValue(node.dataInputs["vec"].ownValue, node.dataInputs["vec"].type, type);
        node.dataInputs["vec"].type = type;
    },
    hasInput(input, def) {
        return def.availableTypes?.includes(input) ? input : null;
    },

    getData: (portId, node, context) => {
        const vec = context.getInputValueVector(node, "vec");
        if (portId === "0") {
            return vec[0];
        }
        if (portId === "1") {
            return vec[1];
        }
        if (portId === "2") {
            return vec[2];
        }
        if (portId === "3") {
            return vec[3];
        }
    },
    getShaderCode(node, context) {
        return Object.keys(node.dataOutputs)
            .map((id, i) => generateShaderCodeFromNodeData(node, context, id, ["vec"], ({ vec }) => `${vec}.${"xyzw"[i]}`))
            .join("\n");
    },
};
