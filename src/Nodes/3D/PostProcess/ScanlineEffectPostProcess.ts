import { IconBadge3d, IconPhoto } from "@tabler/icons-react";
import { BlendFunction, EffectPass, ScanlineEffect } from "postprocessing";
import { DoubleIconGen } from "../../../Components/Generics/DoubleIcon";
import { Port } from "../../../Types/PortTypeGenerator";
import { PostProcessLayer, ScanlineEffectPostProcessLayer } from "../../../Types/PostProcessLayer";
import { PostProcessNodeDefinition } from "../../../Types/PostProcessNodeDefinition";
import { enumToRecord } from "../../../Utils/misc/enumUtils";


export const ScanlineEffectPostProcessNode: PostProcessNodeDefinition<ScanlineEffectPostProcessLayer, ScanlineEffect> = {
    id: "PostProcess3D/ScanlineEffect",
    description: "Add a post process effect that mimic scanline on old TV",
    icon: DoubleIconGen(IconPhoto, IconBadge3d),
    tags: ["3D", "PostProcess"],
    dataInputs: [
        Port.number("density", 1.25),
        Port.slider("opacity", 1),
        Port.dropdown("blendmode", enumToRecord(BlendFunction), BlendFunction.OVERLAY)
    ],
    dataOutputs: [
        Port.struct("effect")
    ],
    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        const density = context.getInputValueNumber(node, "density");
        const opacity = context.getInputValueNumber(node, "opacity")
        const blendmode = context.getInputValueNumber(node, "blendmode")
        const effect: PostProcessLayer = {
            effectType: "PostProcess3D/ScanlineEffect",
            id: node.id,
            density,
            opacity,
            blendmode
        }
        return effect;
    },
    add3dPostProcess(layer, composer, camera) {
        const scanlineEffect = new ScanlineEffect({
            density: layer.density,
            blendFunction: layer.blendmode
        });
        composer.addPass(new EffectPass(camera, scanlineEffect));
        return (layer) => {
            scanlineEffect.density = layer.density;
            scanlineEffect.blendMode.setOpacity(layer.opacity)
        };
    },
};


