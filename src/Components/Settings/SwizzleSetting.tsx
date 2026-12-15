import { useCallback } from "react";
import styled from "styled-components";
import { SettingComponent } from "../../Types/SettingComponent";
import { SettingProps } from "../../Types/SettingProps";
import { DropdownInput } from "../Generics/Inputs/DropdownInput";
import { PortType } from "../../Types/PortType";
import { SwizzleKey } from "../../Utils/math/swizzle/SwizzleOperations";
import { PortTypeDefinitions } from "../../Types/PortTypeDefinitions";


const StyledDiv = styled.div`
    
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--padding-small);

    & div {
        display: flex;
        flex-direction: row;
    }
`
export type SwizzleData = {
    output: PortType,
    components: SwizzleKey[]
}

export const validSwizzleType: PortType[] = [
    "vector2",
    "vector3",
    "color",
    "quaternion",
    "vector4"
]

export const SwizzleSetting: SettingComponent<any> = {
    SettingUI: function ({ onChange, value, node }: SettingProps<any>) {
        const vv = value as SwizzleData;

        const input = PortTypeDefinitions[node.selectedType];
        const output = PortTypeDefinitions[vv.output];

        const onChangeOutput = useCallback((p: PortType) => {
            const n: SwizzleData = {
                output: p,
                components: sanitize(vv.components, node.selectedType, p)
            }
            onChange(n);
        }, [vv, onChange])

        const onChangeComponent = useCallback((v: SwizzleKey, i: number) => {
            const t = sanitize(vv.components, node.selectedType, vv.output);
            t[i] = v;
            console.log(t, v, i);
            const n: SwizzleData = {
                output: vv.output,
                components: sanitize(t, node.selectedType, vv.output)
            }
            onChange(n);
        }, [vv, onChange])

        const options = input.componentNames ? [...input.componentNames, "0", "1"] : []

        return (
            <StyledDiv>
                <DropdownInput onChange={onChangeOutput} value={vv.output} options={validSwizzleType}></DropdownInput>
                <div>
                    {
                        output.componentNames?.map((a, i) => {
                            return <DropdownInput
                                onChange={v => onChangeComponent(v, i)}
                                value={vv.components[i] || "0"}
                                options={options}
                            ></DropdownInput>
                        })
                    }
                </div>
            </StyledDiv>
        );
    },
    getSettingSize: function (value, def): number {
        return 78;
    }
}

function sanitize(components: SwizzleKey[], i: PortType, o: PortType): SwizzleKey[] {
    const input = PortTypeDefinitions[i];
    const output = PortTypeDefinitions[o];
    if (!output.vectorLength) {
        return [];
    }
    components = [...components, "0", "0", "0", "0", "0", "0"]
    for (let i = 0; i < output.vectorLength; i++) {
        console.log(components);
        components[i] = components[i] || "0"

    }

    return components.slice(0, output.vectorLength)
}