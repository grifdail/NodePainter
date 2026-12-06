import Sketch from "@uiw/react-color-sketch";
import { Menu } from "@szhsin/react-menu";
import { ReactNode, useMemo } from "react";
import { InputProps } from "./InputProps";
import styled from "styled-components";
import { Input, InputBackgroundColor } from "../../StyledComponents/Input";
import { usePlayerPref } from "../../../Hooks/usePlayerPref";
import { Color } from "../../../Types/vectorDataType";
import { fromHex, invertColor, toHex, validateHex } from "../../../Utils/math/colorUtils";
import { useSubmitOnBlur } from "../../../Hooks/useSubmitOnBlur";
import { applyConstraint, ConstrainDeclaration } from "../../../Utils/ui/applyConstraints";

export const ColorButton = styled.button<{ $color: string }>`
  background: ${(props) => props.$color};
  width: 100px;
  flex-shrink: 0;
  flex-basis: 24;
  display: inline-block;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  cursor: pointer;
  border: none;
`;

export const ColorInputDiv = styled.div<{ $color: string; $opposite: string }>`
  display: flex;
  flex-direction: row-reverse;
  justify-content: end;
  align-items: center;
  flex-grow: 1;

  padding-right: var(--padding-small);

  transition: background-color 0.3s;

  background: ${InputBackgroundColor};
  border-radius: 24px;

  & > input {
    flex: 1 0 10px;
    display: block;
    border: none;
    transition: color 0.3s;
    width: 10px;
    background: none;
    font-family: monospace;
    margin-left: 8px;

    &:focus,
    &:hover {
      background: none !important;
    }
  }

  &:focus-within,
  &:hover {
    background: var(--color-selected);
  }
  &:has(button:hover) {
    background: ${(props) => props.$color};

    & input {
      color: ${(props) => props.$opposite};
    }
  }
`;

function ColorPicker({ disabled, value, onChange, constrains }: { disabled?: boolean; value: Color; toHexFull: (c: Color) => string; onChange: (c: Color) => void; constrains?: ConstrainDeclaration[] }) {
    const palette = usePlayerPref((state) => state.colorPreset);
    const paletteHex = useMemo(() => palette.map((item) => toHex(item)), [palette]);

    return (
        <Menu
            portal
            aria-disabled={disabled}
            menuButton={<ColorButton $color={toHex(value, true)} />}>
            <Sketch
                color={toHex(value, true)}
                presetColors={paletteHex}
                onChange={(color) => {
                    onChange(applyConstraint(fromHex(color.hexa), value, constrains));
                }}
            />
        </Menu>
    );
}

export function ColorInput({ onChange, value, disabled }: InputProps<Color> & { children?: ReactNode; disabled?: boolean }) {
    const toHexFull = (a: Color) => toHex(a, true);
    const hex = toHexFull(value);

    const { rawField, setRawField, onBlur } = useSubmitOnBlur(value || 0, toHexFull, onChange, (newValue: string): undefined | Color => {
        if (validateHex(newValue)) {
            return fromHex(newValue);
        } else {
            return undefined;
        }
    });

    return (
        <ColorInputDiv
            $color={hex}
            $opposite={invertColor(hex, true)}>

            <ColorPicker
                onChange={onChange}
                value={value}
                disabled={disabled}
                toHexFull={toHexFull}></ColorPicker>
            <Input
                value={rawField}
                onBlur={(e) => onBlur(e.target.value)}
                onChange={(e) => setRawField(e.target.value)}
                disabled={disabled}
            />
        </ColorInputDiv>
    );
}
