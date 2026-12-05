import { Menu, MenuDivider, MenuItem, SubMenu } from "@szhsin/react-menu";
import { usePlayerPref } from "../../../Hooks/usePlayerPref";
import { ColorPalette } from "../../../Types/vectorDataType";
import { IconMenu2 } from "@tabler/icons-react";
import { MenuItemWithPalettePreview } from "./ColorPreview";
import { Button } from "../../Generics/Button";
import { ReactElement, useCallback } from "react";
import { useDialog } from "../../../Hooks/useDialog";
import { TextInput } from "../../Generics/Inputs/TextInput";
import { groupPaletteBySize } from "../../../Data/Palettes";
import { camelCaseToWords } from "../../../Utils/ui/camelCaseToWords";
import { cp } from "fs";
import { sortByHue, sortByLightness, sortBySaturation, sortByValue } from "../../../Utils/math/colorUtils";

export function PaletteMenu({ onLoaded, currentPalette, button, children }: { onLoaded: (arg: ColorPalette) => void; currentPalette: ColorPalette; button?: ReactElement; children?: ReactElement }) {
    const savedPalettes = usePlayerPref((state) => state.palettes);
    const paletteSorted = groupPaletteBySize(savedPalettes);
    const setSavedPalette = usePlayerPref((state) => state.savePalette);

    function savePalette() {
        useDialog.getState().open({
            callback: function (button: any, fieldResult: { [key: string]: any } | undefined): void {
                if (button === "confirm" && fieldResult && fieldResult.name !== null && fieldResult.name !== "") {
                    setSavedPalette(fieldResult.name as string, currentPalette);
                }
            },
            buttons: [
                {
                    key: "cancel",
                    label: "cancel",
                    style: "invisible",
                },
                {
                    key: "confirm",
                    label: "confirm",
                    style: "normal",
                },
            ],
            fields: [
                {
                    key: "name",
                    label: "name",
                    input: TextInput,
                },
            ],
        });
    }

    const flip = useCallback(() => {
        onLoaded(currentPalette.toReversed())
    }, [currentPalette, onLoaded]);

    const moveUp = useCallback(() => {
        onLoaded([...currentPalette.slice(1), currentPalette[0]])
    }, [currentPalette, onLoaded]);

    const moveDown = useCallback(() => {
        onLoaded([currentPalette[currentPalette.length - 1], ...currentPalette.slice(0, -1)])
    }, [currentPalette, onLoaded]);

    const onSortHue = useCallback(() => {
        onLoaded(sortByHue(currentPalette))
    }, [currentPalette, onLoaded]);
    const onSortSaturation = useCallback(() => {
        onLoaded(sortBySaturation(currentPalette))
    }, [currentPalette, onLoaded]);
    const onSortLightness = useCallback(() => {
        onLoaded(sortByLightness(currentPalette))
    }, [currentPalette, onLoaded]);
    const onSortValue = useCallback(() => {
        onLoaded(sortByValue(currentPalette))
    }, [currentPalette, onLoaded]);

    return (
        <Menu
            align="end"
            portal
            menuButton={button != null ? button : <Button icon={IconMenu2}></Button>}>
            <MenuItem onClick={flip}>Flip</MenuItem>
            <MenuItem onClick={moveUp}>Shift Up</MenuItem>
            <MenuItem onClick={moveDown}>Shift Down</MenuItem>
            <SubMenu label="Sort By">
                <MenuItem onClick={onSortHue}>Hue</MenuItem>
                <MenuItem onClick={onSortSaturation}>Saturation</MenuItem>
                <MenuItem onClick={onSortLightness}>Lightness</MenuItem>
                <MenuItem onClick={onSortValue}>Value</MenuItem>
            </SubMenu>
            <MenuDivider></MenuDivider>
            <MenuItem onClick={savePalette}>Save Palette</MenuItem>
            <MenuDivider></MenuDivider>

            <SubMenu
                label="Create from saved palette"
                overflow="auto">
                {
                    Object.entries(paletteSorted).map(([group, content]) => {
                        return <SubMenu
                            label={camelCaseToWords(group)}
                            overflow="auto">
                            {Object.entries(content).map(([key, value]) => (
                                <MenuItemWithPalettePreview
                                    key={key}
                                    id={key}
                                    value={value}
                                    onClick={() => onLoaded(value)}
                                />
                            ))}
                        </SubMenu>

                    })
                }


            </SubMenu>
            {children && <MenuDivider />}
            {children}
        </Menu>
    );
}
