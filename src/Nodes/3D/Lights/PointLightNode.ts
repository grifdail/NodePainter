import { IconBulb } from "@tabler/icons-react";
import { PointLight } from "three";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { Port } from "../../../Types/PortTypeGenerator";
import { readFromCacheWithVersion } from "../../../Utils/graph/execution/blackboardCache";
import { toThreeColor, White } from "../../../Utils/math/colorUtils";


export const PointLightNode: NodeDefinition = {
    id: "3D/Light/PointLight",
    label: "Point Light",
    description: "A light emiting in all direction from a source",
    icon: IconBulb,
    tags: ["3D", "Light"],
    dataInputs: [
        Port.color("color", White()),
        Port.number("intensity", 0.3),
        Port.vector3("position"),
        Port.number("distance", 0),
        Port.number("decay", 0),
        Port.cacheId(),
        Port.Hidden.version(),
    ],
    dataOutputs: [
        {
            id: "out",
            type: "object3d",
            defaultValue: null
        }
    ],
    settings: [],
    getData(portId, node, context) {
        const color = context.getInputValueColor(node, "color");
        const intensity = context.getInputValueNumber(node, "intensity");
        const position = context.getInputValueVector3(node, "position");
        const distance = context.getInputValueNumber(node, "distance");
        const decay = context.getInputValueNumber(node, "decay");
        const light = readFromCacheWithVersion(context, node, () => {
            const self = new PointLight(toThreeColor(color), intensity);
            return self;
        })
        light.color.set(toThreeColor(color));
        light.intensity = intensity;
        light.position.set(...position);
        light.distance = distance;
        light.decay = decay;
        return light;
    },
};
