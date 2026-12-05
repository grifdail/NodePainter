import { Effect, EffectAttribute } from "postprocessing";
import { Texture, Uniform, Vector2, Vector4 } from "three";
import fragmentShader from "./advancedFogEffect.frag?raw";

export class AdvancedFogEffect extends Effect {

    constructor({
        minRange, maxRange, gradient, gradientY, mask, maskTolerance }: {
            minRange: number,
            maxRange: number,
            gradient: Texture,
            gradientY: number,
            mask: Vector4,
            maskTolerance: Vector2
        }) {

        super("FogEffect", fragmentShader, {
            attributes: EffectAttribute.DEPTH,
            uniforms: new Map([
                ["minRange", new Uniform(minRange)],
                ["maxRange", new Uniform(maxRange)],
                ["gradient", new Uniform(gradient)],
                ["gradientY", new Uniform(gradientY)],
                ["mask", new Uniform(mask)],
                ["maskTolerance", new Uniform(maskTolerance)]
            ] as any)
        });

    }

    public set minRange(v: number) {
        var u = this.uniforms.get("minRange");
        if (u) {
            u.value = v;
        }
    }
    public set maxRange(v: number) {
        var u = this.uniforms.get("maxRange");
        if (u) {
            u.value = v;
        }
    }
    public set gradient(v: Texture) {
        var u = this.uniforms.get("gradient");
        if (u) {
            u.value = v;
        }
    }
    public set gradientY(v: number) {
        var u = this.uniforms.get("gradientY");
        if (u) {
            u.value = v;
        }
    }
    public set mask(v: Vector4) {
        var u = this.uniforms.get("mask");
        if (u) {
            u.value = v;
        }
    }
    public set maskTolerance(v: Vector2) {
        var u = this.uniforms.get("maskTolerance");
        if (u) {
            u.value = v;
        }
    }

}