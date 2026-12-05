import { IconBadge3d, IconPhoto } from "@tabler/icons-react";
import { EffectPass } from "postprocessing";
import { Texture, Vector2, Vector4 } from "three";
import { DoubleIconGen } from "../../../Components/Generics/DoubleIcon";
import { Port } from "../../../Types/PortTypeGenerator";
import { AdvancedFogPostProcessLayer } from "../../../Types/PostProcessLayer";
import { PostProcessNodeDefinition } from "../../../Types/PostProcessNodeDefinition";
import { AdvancedFogEffect } from "../../../Utils/3d/AdvancedFogEffect";
import { White } from "../../../Utils/math/colorUtils";


export const AdvancedFogPostProcessNode: PostProcessNodeDefinition<AdvancedFogPostProcessLayer, AdvancedFogEffect> = {
    id: "PostProcess3D/AdvancedFog",
    description: "Add a post process effect where item in the back get mixed with a color",
    icon: DoubleIconGen(IconPhoto, IconBadge3d),
    tags: ["3D", "PostProcess"],
    dataInputs: [
        Port.number("min", 0),
        Port.number("max", 20),
        Port.image("gradient"),
        Port.Hidden.number("gradientY", 0.5),
        Port.Hidden.color("mask", White()),
        Port.Hidden.vector2("maskTolerance", [100, 100]),
    ],
    dataOutputs: [
        Port.struct("effect")
    ],
    codeBlockType: "expression",
    settings: [],
    getData: (portId, node, context) => {
        const min = context.getInputValueNumber(node, "min");
        const max = context.getInputValueNumber(node, "max");
        const gradient = context.getInputValueImage(node, "gradient");
        const gradientY = context.getInputValueNumber(node, "gradientY");
        const mask = context.getInputValueColor(node, "mask");
        const maskTolerance = context.getInputValueVector2(node, "maskTolerance");
        if (!gradient) {
            return;
        }
        const effect: AdvancedFogPostProcessLayer = {
            effectType: "PostProcess3D/AdvancedFog",
            id: node.id,
            minRange: min,
            maxRange: max,
            gradient,
            gradientY,
            mask,
            maskTolerance
        }
        return effect;
    },
    add3dPostProcess(layer, composer, camera, scene) {
        const fogEffect = new AdvancedFogEffect({
            minRange: layer.minRange,
            maxRange: layer.maxRange,
            gradient: layer.gradient.getThreeJs() as Texture,
            gradientY: layer.gradientY,
            mask: new Vector4(...layer.mask),
            maskTolerance: new Vector2(...layer.maskTolerance)
        });
        composer.addPass(new EffectPass(camera, fogEffect));
        return (layer) => {
            fogEffect.minRange = layer.minRange;
            fogEffect.maxRange = layer.maxRange;
            fogEffect.gradientY = layer.gradientY;
            fogEffect.mask = new Vector4(...layer.mask);
            fogEffect.maskTolerance = new Vector2(...layer.maskTolerance);
        };
    },
};
