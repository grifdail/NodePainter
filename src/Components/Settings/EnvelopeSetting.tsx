import { Menu, MenuButton, MenuItem } from "@szhsin/react-menu";
import { IconPlus, IconX } from "@tabler/icons-react";
import { useDrag } from "@use-gesture/react";
import { useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";
import { Easing, EasingFunctionType } from "../../libs/easing";
import { EasingIcon } from "../../libs/EasingIcon";
import { createDefaultEnvelopeStop, EnvelopeData, EnvelopeStop, interpolateEnvelope } from "../../Types/EnvelopeData";
import { SettingComponent } from "../../Types/SettingComponent";
import { EnvelopeSettingDefinition, OwnSettingDefinition } from "../../Types/SettingDefinition";
import { SettingProps } from "../../Types/SettingProps";
import { moveUpArray } from "../../Utils/misc/moveUpArray";
import { calculateSVGPathForMathFunction } from "../../Utils/ui/calculateSVGPathForMathFunction";
import { Button } from "../Generics/Button";
import { NumberInput } from "../Generics/Inputs/NumberInput";
import { ButtonGroup } from "../StyledComponents/ButtonGroup";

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
      width: 50px;
      flex: 1 0 50px;
      text-align: center;
    }

    & > button {
      flex: 0 0 30px;
      height: 100%;
      border: none;
      background: none;
      cursor: pointer;
    }

    & > button.delete {
      flex: 0 0 30px;
      border: none;
      cursor: pointer;
    }
  }
`;

export const EnvelopeSetting: SettingComponent<OwnSettingDefinition> = {
    SettingUI: function GradientSetting({ onChange, value, def }: SettingProps<OwnSettingDefinition>) {
        const list = value as EnvelopeData;

        function onChangeHeight(i: number, value: any): void {
            onChange([...list.slice(0, i), { ...list[i], height: value }, ...list.slice(i + 1, list.length)]);
        }
        function onChangeLerp(i: number, value: EasingFunctionType): void {
            onChange([...list.slice(0, i), { ...list[i], lerp: value }, ...list.slice(i + 1, list.length)]);
        }
        function onChangePosition(i: number, pos: any): void {
            const newList = [...list.slice(0, i), { ...list[i], pos: Math.min(1, Math.max(pos, 0)) }, ...list.slice(i + 1, list.length)];
            newList.sort((a: EnvelopeStop, b: EnvelopeStop) => a.pos - b.pos);
            onChange(newList);
        }

        function addNewStop(): void {
            const newList: EnvelopeData = [...list, createDefaultEnvelopeStop()];
            newList.sort((a: EnvelopeStop, b: EnvelopeStop) => a.pos - b.pos);
            onChange(newList);
        }

        function removeStop(i: number): void {
            if (list.length > 2) {
                onChange([...list.slice(0, i), ...list.slice(i + 1, list.length)]);
            }
        }

        return (
            <div>
                <EnvelopePreview
                    value={list}
                    width={272}
                    height={100}
                    onChange={onChange}></EnvelopePreview>
                <ColorList>
                    {list.map((stop: EnvelopeStop, i: number) => (
                        <li key={i}>
                            <NumberInput
                                value={stop.pos}
                                onChange={(v) => onChangePosition(i, v)}></NumberInput>
                            <NumberInput
                                value={stop.height}
                                onChange={(v) => onChangeHeight(i, v)}></NumberInput>
                            <Menu
                                portal
                                viewScroll="auto"
                                overflow="auto"
                                menuButton={
                                    <MenuButton className={"button"}>
                                        <EasingIcon fn={stop.lerp}></EasingIcon>
                                    </MenuButton>
                                }>
                                {Object.values(Easing).map((item) => (
                                    <MenuItem
                                        key={item}
                                        onClick={() => onChangeLerp(i, item)}>
                                        <EasingIcon fn={item}></EasingIcon> {item}
                                    </MenuItem>
                                ))}
                            </Menu>
                            <button
                                className="delete"
                                onClick={() => removeStop(i)}
                                disabled={list.length <= 1}>
                                <IconX />
                            </button>
                        </li>
                    ))}
                </ColorList>

                <ButtonGroup>
                    <Button
                        icon={IconPlus}
                        onClick={addNewStop}></Button>
                </ButtonGroup>
            </div>
        );
    },
    getSettingSize: function (value, def): number {
        return 32 * value.length + 50 + 108 + 10;
    }
}


const StyledPreview = styled.svg`
  background-color: white;
  margin-bottom: var(--padding-small);
`;

const Dot = styled.circle`
  fill: var(--color-number);
  cursor: pointer;
`;

function EnvelopePreview({ value, width, height, onChange }: { onChange: (value: any) => void; value: EnvelopeData; width: number; height: number }) {
    const [localCopy, setLocalCopy] = useState(structuredClone(value));
    const bind = useDrag(({ args: [i, item], tap, active, delta: [x, y] }) => {
        if (svgBlock.current) {
            const rect = svgBlock.current.getBoundingClientRect();
            const pos = Math.min(1, Math.max(item.pos + x / rect.width, 0));
            const h = Math.min(1, Math.max(0, item.height - y / rect.height));
            const newItem = { ...localCopy[i], pos: pos, height: h };
            if (tap) {
                newItem.lerp = moveUpArray(Object.values(Easing), newItem.lerp);
            }
            const newList = [...localCopy.slice(0, i), newItem, ...localCopy.slice(i + 1, localCopy.length)];

            newList.sort((a: EnvelopeStop, b: EnvelopeStop) => a.pos - b.pos);
            setLocalCopy(newList);
            if (!active) {
                onChange(newList);
            }
        }
    });

    useEffect(() => {
        setLocalCopy(structuredClone(value));
    }, [value]);

    var svgBlock = useRef<SVGSVGElement>(null);
    function onDoubleClick(event: any) {
        if (svgBlock.current) {
            const rect = svgBlock.current.getBoundingClientRect();
            const x = (event.clientX - rect.x) / rect.width;
            const y = 1 - (event.clientY - rect.y) / rect.height;

            const newList: EnvelopeData = [
                ...value,
                {
                    pos: x,
                    height: y,
                    lerp: Easing.Linear,
                },
            ];
            newList.sort((a: EnvelopeStop, b: EnvelopeStop) => a.pos - b.pos);
            onChange(newList);
        }
    }

    const values = useMemo(() => Array.from({ length: 100 }).map((v: any, i: number) => interpolateEnvelope(localCopy, i / 99)), [localCopy]);
    const path = useMemo(() => calculateSVGPathForMathFunction(values, width, height, 0, 1), [height, values, width]);

    return (
        <StyledPreview
            width={width}
            height={height}
            onDoubleClick={onDoubleClick}
            ref={svgBlock}>
            <path
                d={path.join("\n")}
                fill="rgba(0,0,0,0.5)"></path>
            {localCopy.map((item: EnvelopeStop, i: number) => (
                <Dot
                    key={i}
                    r="10"
                    {...bind(i, item)}
                    cx={item.pos * width}
                    cy={height * (1 - item.height)}></Dot>
            ))}
        </StyledPreview>
    );
}
