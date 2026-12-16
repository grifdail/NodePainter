import styled from "styled-components";
import { InputProps } from "./InputProps";
import { NumberInput } from "./NumberInput";
import { InputBackgroundColor } from "../../StyledComponents/Input";
import { IconDice } from "@tabler/icons-react";

const SliderInputDiv = styled.div`
  display: flex;
  flex-direction: row-reverse;
  justify-content: end;
  align-items: center;
  flex-grow: 1;

  padding-right: var(--padding-small);

  transition: background-color 0.3s;

  background: ${InputBackgroundColor};
  border-radius: 24px;

    & button {
        border: none;
        padding: 0;
        background: none;
        cursor: pointer;
        border-radius: var(--border-radius-small);

        &:hover {
            background: var(--color-selected);
            vertical-align: center;
            align-items:center;
            align-content:center;
        }
    }


`;

export function RandomNumberInput({ onChange, value, disabled }: InputProps<number>) {
    return (
        <SliderInputDiv>
            <button onClick={() => onChange(Math.round(Math.random() * 10000000))} disabled={disabled}>
                <IconDice></IconDice>
            </button>
            <NumberInput
                value={value}
                onChange={onChange}
                disabled={disabled}></NumberInput>
        </SliderInputDiv>
    );
}


