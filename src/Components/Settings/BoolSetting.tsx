import { BoolSettingDefinition } from "../../Types/SettingDefinition";
import { BoolInput } from "../Generics/Inputs/BoolInput";
import { Fieldset } from "../StyledComponents/Fieldset";
import { SettingComponent } from "../../Types/SettingComponent";
import { SettingProps } from "../../Types/SettingProps";

export const BoolSetting: SettingComponent<BoolSettingDefinition> = {
    SettingUI: function ({ onChange, value, def }: SettingProps<BoolSettingDefinition>) {
        return (
            <Fieldset
                label={def.label || def.id}
                value={value}
                onChange={onChange}
                input={BoolInput}></Fieldset>
        );
    },
    getSettingSize: (value, def) => {
        return 48;
    }
};
