import { Euler, Quaternion as TQuaternion } from "three";
import { Vector3 } from "../../../Types/vectorDataType";
import { VectorInput } from "./VectorInput";
import { CacheIdData } from "../../../Types/CacheIdData";
import { NumberInput } from "./NumberInput";
import { IconWand } from "@tabler/icons-react";
import styled from "styled-components";

const StyledButton = styled.button`
    border: none;
    padding:0;
    margin:0;
    background: none;

    &:hover {
        background: rgba(0, 0, 0, 0.2);
    }
`
const StyledSpan = styled.span`
   display: flex;
   align-items: center;
   justify-content: stretch;
   flex: 1 1 auto;
   padding-right: var(--padding-medium);
   gap: var(--padding-medium);

   & > span {
    flex:1 1 auto;
    text-align: right;
   }

`

export function CacheIdInput({ onChange, value, disabled }: { onChange: (value: any) => void; value: any, disabled?: boolean }) {

    const v = value as CacheIdData;
    console.log(v);
    return <StyledSpan>

        {
            v !== "AUTO" ? <NumberInput value={v} onChange={onChange}></NumberInput> : <span>Auto</span>
        }
        <StyledButton onClick={() => {
            onChange(v === "AUTO" ? 0 : "AUTO")
        }}>
            <IconWand></IconWand>
        </StyledButton>
    </StyledSpan >;
}
