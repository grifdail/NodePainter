import { SettingDefinition } from "../../Types/SettingDefinition";
import { NodeData } from "../../Types/NodeData";
import { SettingComponents } from "../Settings/SettingsComponents";
import { SettingComponent } from "../../Types/SettingComponent";
import { memo } from "react";
import { NodeDefinition } from "../../Types/NodeDefinition";

export const SettingControl = memo(({ y, value, def, onChange, nodeData, nodeDef, useHTML }: { y: number; useHTML?: boolean; value: any; nodeData: NodeData; def: SettingDefinition; onChange: (params: any) => void, nodeDef: NodeDefinition }) => {
    const DefinedComponent = SettingComponents[def.type] as SettingComponent<any>;
    const height = DefinedComponent.getSettingSize(value, def, nodeData, nodeDef);
    if (useHTML) {
        return (
            <DefinedComponent.SettingUI
                value={value}
                def={def}
                onChange={onChange}
                node={nodeData}
                nodeDef={nodeDef}
            />
        );
    }
    return (
        <g transform={`translate(0, ${y})`}>
            <foreignObject
                x="14"
                height={height}
                width="274">
                <DefinedComponent.SettingUI
                    value={value}
                    def={def}
                    nodeDef={nodeDef}
                    onChange={onChange}
                    node={nodeData}
                />
            </foreignObject>
        </g>
    );
});

