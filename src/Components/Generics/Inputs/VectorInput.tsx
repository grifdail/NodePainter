import styled from "styled-components";
import { Vector } from "../../../Types/vectorDataType";
import { applyConstraint, ConstrainDeclaration } from "../../../Utils/ui/applyConstraints";
import { NumberInput } from "../Inputs/NumberInput";
import { isArray } from "mathjs";

const StyledDiv = styled.div`
  display: flex;
  flex-direction: row;
  flex: 1 1 10px;
  gap: 1px;

  & > input {
    flex: 1 1 10px;
    width: 10px;
  }
`;

export function VectorInput({ onChange, value, constrains, disabled }: { onChange: (value: any) => void; value: Vector; constrains?: ConstrainDeclaration[], disabled?: boolean }) {
    const onInputChange = (newValue: number, property: number) => {
        var newVector = value.slice();
        newVector[property] = newValue;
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
        </StyledDiv>
    );
}
