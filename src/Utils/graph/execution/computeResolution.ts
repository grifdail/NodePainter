import { ResolutionSettingData } from "../../../Types/ResolutionSettingData";
import { Vector2 } from "../../../Types/vectorDataType";
import { ExecutionContext } from "./createExecutionContext";

export function computeResolution(context: ExecutionContext, setting: ResolutionSettingData): Vector2 {
    if (setting.mode === "static") {
        return [Math.floor(setting.width), Math.floor(setting.height)];
    }
    const { width, height } = context.p5;
    if (setting.mode === "original") {
        return [width, height]
    } else {
        return [Math.floor(width * setting.scale), Math.floor(height * setting.scale)]
    }
}