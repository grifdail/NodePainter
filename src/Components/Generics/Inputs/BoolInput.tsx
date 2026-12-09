import styled from "styled-components";
import { InputProps } from "./InputProps";
import { InputBackgroundColor } from "../../StyledComponents/Input";

const BoolDiv = styled.div`
  flex: 1 1 100px;
  display: flex;
  justify-content: end;
  align-items: center;
  cursor: pointer;

  background: ${InputBackgroundColor};
  border-radius: 24px;
  padding: var(--padding-small);

  transition: background-color 0.3s;

  &:focus-within,
  &:hover {
    background: var(--color-selected);
  }

  input {
    appearance: none;
    min-width: 50px;
    height:24px;
    border-radius: 24px ;
    background: transparent;
    position: relative;
    cursor:pointer;
    border: 3px solid var(--color-property, var(--color-text));
    transition: background 0.3s ease-in-out;

    &::after {
        content:"";
        width: 24px;
        aspect-ratio:1;
        display: block;
        position: absolute;
        left: -3px;
        top: -3px;
        border-radius: 20px ;
        transition: all 0.3s ease-in-out;
        border: 3px solid var(--color-property, var(--color-text));
        box-sizing: border-box;
        background: white;
    }
     &:checked {
        background: var(--color-property, var(--color-text-minor));
        
    }
    &:checked::after {
        left: calc(100% - 24px + 3px);
        //background:var(--color-property);
    }
  }
`;

export function BoolInput({ onChange, value, disabled }: InputProps<boolean>) {
    return (
        <BoolDiv onClick={() => onChange(!value)}>
            <input
                disabled={disabled}
                type="checkbox"
                checked={value}
                onChange={(e) => onChange(!value)}
            />
        </BoolDiv>
    );
}
