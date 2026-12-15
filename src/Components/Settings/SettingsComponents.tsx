import { SettingDefinition } from "../../Types/SettingDefinition";
import { DropdownSetting } from "./DropdownSetting";
import { NumberSetting } from "./NumberSetting";
import { StringSetting } from "./StringSetting";
import { ButtonsSettings } from "./ButtonsSettings";
import { EasingSetting } from "./EasingPreview";
import { GroupSetting } from "./GroupSetting";
import { BoolSetting } from "./BoolSetting";
import { ImageSelectSetting } from "./ImageSelectSetting";
import { EmptySetting } from "./EmptySetting";
import { TextAreaSetting } from "./TextAreaSetting";
import { Vector2Setting } from "./Vector2Setting";
import { ImagePreviewSetting } from "./ImagePreviewSetting";
import { SettingComponent } from "../../Types/SettingComponent";
import { ResolutionSetting } from "./ResolutionSetting";
import { SeedSetting } from "./SeedSetting";
import { CurvePreviewSetting } from "./CurvePreview";
import { OwnSetting } from "./OwnSetting";



export const SettingComponents: { [TDefinition in SettingDefinition as TDefinition["type"]]: SettingComponent<TDefinition> } = {
    dropdown: DropdownSetting,
    number: NumberSetting,
    vector2: Vector2Setting,
    "image-preview": ImagePreviewSetting,
    string: StringSetting,
    hidden: EmptySetting,
    button: ButtonsSettings,
    "easing-preview": EasingSetting,
    group: GroupSetting,
    bool: BoolSetting,
    "image-select": ImageSelectSetting,
    "text-area": TextAreaSetting,
    resolution: ResolutionSetting,
    "seed": SeedSetting,
    "curve-preview": CurvePreviewSetting,
    "own-setting": OwnSetting
};


