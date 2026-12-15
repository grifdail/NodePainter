import { SettingComponent } from "../../Types/SettingComponent";
import { SettingProps } from "../../Types/SettingProps";
import { ButtonGroup } from "../StyledComponents/ButtonGroup";
import styled from "styled-components";
import { IconAdjustments, IconArrowDown, IconArrowUp, IconTrash } from "@tabler/icons-react";
import { createColor } from "../../Types/vectorDataType";
import { PaletteMenu } from "./ChildComponents/PaletteMenu";
import { Button } from "../Generics/Button";
import { Menu, MenuItem } from "@szhsin/react-menu";
import { useListManipulator } from "../../Hooks/useListManipulator";
import { ColorInput } from "../Generics/Inputs/ColorInput";
import { OwnSettingDefinition, PaletteSettingDefinition } from "../../Types/SettingDefinition";
import { NodeDefinitionWithOwnSetting } from "../../Types/NodeDefinition";


export const OwnSetting: SettingComponent<OwnSettingDefinition> = {
    SettingUI: function ({ nodeDef, ...props }: SettingProps<OwnSettingDefinition>) {

        const nn = nodeDef as NodeDefinitionWithOwnSetting;

        if (nn && nn.SettingUI) {
            return <nn.SettingUI {...props} nodeDef={nodeDef}></nn.SettingUI>
        }

        return null;
    },
    getSettingSize: function (value, def, node, nodeDef): number {
        const nn = nodeDef as NodeDefinitionWithOwnSetting;
        if (nn && nn.getSettingSize) {
            return nn.getSettingSize(value, def, node, nodeDef);
        }
        return 0;

    }
};
