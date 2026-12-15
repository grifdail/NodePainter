import { SettingComponent } from "../../Types/SettingComponent";
import { HiddenSettingDefinition, SettingDefinition } from "../../Types/SettingDefinition";
import { SettingProps } from "../../Types/SettingProps";

export const EmptySetting: SettingComponent<HiddenSettingDefinition> = {
    SettingUI: ({ onChange, value, def }: SettingProps<HiddenSettingDefinition>) => {
        return null;
    },
    getSettingSize: (value: any, def: SettingDefinition) => 0
};
