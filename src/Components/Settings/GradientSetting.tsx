import { SettingComponent } from "../../Types/SettingComponent";
import { SettingProps } from "../../Types/SettingProps";
import { ButtonGroup } from "../StyledComponents/ButtonGroup";
import styled from "styled-components";
import { Menu, MenuDivider, MenuItem, SubMenu } from "@szhsin/react-menu";
import { IconMenu2, IconX } from "@tabler/icons-react";
import { createGradientFromPalette, groupPaletteBySize } from "../../Data/Palettes";
import { usePlayerPref } from "../../Hooks/usePlayerPref";
import { MenuItemWithGradientPreview, MenuItemWithPalettePreview } from "./ChildComponents/ColorPreview";
import { ColorPalette, Gradient, GradientStop, createColor } from "../../Types/vectorDataType";
import { Button } from "../Generics/Button";
import { EditableGradientPreview } from "./ChildComponents/EditableGradientPreview";
import { ColorInput } from "../Generics/Inputs/ColorInput";
import { NumberInput } from "../Generics/Inputs/NumberInput";
import { GradientSettingDefinition, OwnSettingDefinition } from "../../Types/SettingDefinition";
import { camelCaseToWords } from "../../Utils/ui/camelCaseToWords";

const ColorList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-items: stretch;
  justify-content: start;
  padding: 0;
  margin: 0;

  & > li {
    padding: 0;
    margin: 0;
    height: 30px;
    flex: 0 0 30px;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: stretch;
    gap: 2px;

    & > input {
      width: 100px;
      flex: 0 0 50px;
      text-align: center;
    }

    & > button {
      flex: 1 0 50px;
    }

    & > button.delete {
      flex: 0 0 30px;
      border: none;
      cursor: pointer;
    }
  }
`;

export const GradientSetting: SettingComponent<OwnSettingDefinition> = {
    SettingUI: function ({ onChange, value }: SettingProps<OwnSettingDefinition>) {
        const list = value as Gradient;

        function onChangeColor(i: number, color: any): void {
            onChange([...list.slice(0, i), { ...list[i], color }, ...list.slice(i + 1, list.length)]);
        }
        function onChangePosition(i: number, pos: any): void {
            const newList = [...list.slice(0, i), { ...list[i], pos: Math.min(1, Math.max(pos, 0)) }, ...list.slice(i + 1, list.length)];
            newList.sort((a: GradientStop, b: GradientStop) => a.pos - b.pos);
            onChange(newList);
        }

        function addNewColor(): void {
            const newList = [...list, { pos: 1, color: createColor() }];
            newList.sort((a: GradientStop, b: GradientStop) => a.pos - b.pos);
            onChange(newList);
        }

        function removeColor(i: number): void {
            if (list.length > 2) {
                onChange([...list.slice(0, i), ...list.slice(i + 1, list.length)]);
            }
        }

        function loadFromPalette(palette: ColorPalette) {
            onChange(createGradientFromPalette(palette));
        }

        function loadGradient(gradient: Gradient) {
            onChange(structuredClone(gradient));
        }

        const saveGradientToStore = usePlayerPref((pref) => pref.saveGradient);
        const ownGradients = usePlayerPref((pref) => pref.gradient);
        const ownPalettes = usePlayerPref((pref) => pref.palettes);

        const paletteSorted = groupPaletteBySize(ownPalettes);

        function saveGradient() {
            const name = window.prompt("What to name your palette ?", "palette");
            if (name !== null || name !== "") {
                saveGradientToStore(name as string, value);
            }
        }

        function spaceEvenly() {
            onChange(list.map((stop, i) => ({ pos: i / (list.length - 1), color: stop.color })));
        }
        function flip() {
            onChange(list.map((stop, i) => ({ pos: 1 - stop.pos, color: stop.color })).toReversed());
        }

        function makeLoop() {
            const newList = [...list, { color: list[0].color, pos: 1 }];
            onChange(newList.map((stop, i) => ({ pos: i / (newList.length - 1), color: stop.color })));
        }

        return (
            <div>
                <EditableGradientPreview
                    gradient={list}
                    onChange={onChange}
                />
                <ColorList>
                    {list.map((stop: GradientStop, i: number) => (
                        <li key={i}>
                            <NumberInput
                                value={stop.pos}
                                onChange={(v) => onChangePosition(i, v)}></NumberInput>
                            <ColorInput
                                value={stop.color}
                                onChange={(v) => onChangeColor(i, v)}></ColorInput>
                            <button
                                className="delete"
                                onClick={() => removeColor(i)}
                                disabled={list.length <= 1}>
                                <IconX />
                            </button>
                        </li>
                    ))}
                </ColorList>

                <ButtonGroup>
                    <Button
                        onClick={addNewColor}
                        label="Add"
                    />
                    <Menu
                        portal
                        menuButton={<Button icon={IconMenu2} />}>
                        <MenuItem onClick={saveGradient}>Save Gradient</MenuItem>
                        <MenuDivider></MenuDivider>

                        <SubMenu
                            label="Create from a saved palette"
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
                                                onClick={() => loadFromPalette(value)}
                                            />
                                        ))}
                                    </SubMenu>

                                })
                            }

                        </SubMenu>

                        <SubMenu
                            label="Saved Gradient"
                            overflow="auto">
                            {Object.entries(ownGradients).map(([key, value]) => (
                                <MenuItemWithGradientPreview
                                    id={key}
                                    key={key}
                                    value={value}
                                    onClick={() => loadGradient(value)}
                                />
                            ))}
                        </SubMenu>
                        <MenuDivider />
                        <MenuItem onClick={spaceEvenly}>Space Evenly</MenuItem>
                        <MenuItem onClick={flip}>Flip</MenuItem>
                        <MenuItem onClick={makeLoop}>Make Loop</MenuItem>
                    </Menu>
                </ButtonGroup>
            </div>
        );
    },
    getSettingSize: function (value, def): number {
        return 32 * value.length + 70 + 64 + 10;
    }
}