import { SettingComponent } from "../../Types/SettingComponent";
import { SettingProps } from "../../Types/SettingProps";
import { useMemo } from "react";
import { CurvePreviewSettingDefinition } from "../../Types/SettingDefinition";
import { FunctionPreview } from "./FunctionPreview";

export const CurvePreviewSetting: SettingComponent<CurvePreviewSettingDefinition> = {
    SettingUI: function CurvePreviewSettingSetting({ onChange, value, def, node }: SettingProps<CurvePreviewSettingDefinition>) {


        const fn = useMemo(() => (x: number) => def.getValue(x, node), [def, node]);

        return (
            <div>
                <FunctionPreview
                    fn={fn}
                    width={272}
                    height={def.height}
                    resolution={100}></FunctionPreview>

            </div>
        );
    },
    getSettingSize: function (value, def, node): number {
        return 8 + 32 + 10 + def.height;
    }
};

