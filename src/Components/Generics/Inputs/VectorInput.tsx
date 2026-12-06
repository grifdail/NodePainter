import styled from "styled-components";
import { Vector } from "../../../Types/vectorDataType";
import { applyConstraint, ConstrainDeclaration } from "../../../Utils/ui/applyConstraints";
import { NumberInput } from "../Inputs/NumberInput";
import { isArray } from "mathjs";
import { IconLock } from "@tabler/icons-react";
import { useState } from "react";

const StyledDiv = styled.div`
  display: flex;
  flex-direction: row;
  flex: 1 1 10px;
  gap: 1px;
  position: relative;

  & > input {
    flex: 1 1 10px;
    width: 10px;
  }

  & .extra-controls {
    position: absolute;
    opacity: none;
    left: -30px;
    top: 0px;
    display:none;
    z-index: 10px;


    & button {
        border: none;
        padding: 0;
        width: 30px;
        height: 30px;
        align-content: center;
        border-radius: 0;
        background:transparent;

        & svg {

        color: var(--color-disabled);
        }

        &.selected svg {
            color: var(--color-property);
        }
    }


  }

  &:hover .extra-controls {
    display:block;
  }
`;

export function VectorInput({ onChange, value, constrains, disabled }: { onChange: (value: any) => void; value: Vector; constrains?: ConstrainDeclaration[], disabled?: boolean }) {
    const [lock, setUseLock] = useState(false);
    const onInputChange = (newValue: number, property: number) => {
        let newVector = value.slice();
        newVector[property] = newValue;
        if (lock) {
            const sc = newValue / value[property]
            newVector = value.map(a => a * sc)
        }

        onChange(applyConstraint(newVector, value, constrains));

    };
    if (value === undefined || value === null || !isArray(value)) {
        value = [0, 0, 0, 0] as unknown as Vector;
    }
    return (
        <StyledDiv>


            {value.map((comp, i) => (
                <NumberInput
                    disabled={disabled}
                    key={i}
                    value={comp}
                    onChange={(e: number) => onInputChange(e as number, i)}></NumberInput>
            ))}
            <div className="extra-controls">
                <button onClick={() => setUseLock(!lock)} className={lock ? "selected" : ""} data-tooltip-id="tooltip" data-tooltip-content={"lock"}><IconLock></IconLock></button>
            </div>
        </StyledDiv>
    );
}
