import { IconEdit, IconEye, IconMenu, IconSettings } from "@tabler/icons-react";
import { useToggle } from "@uidotdev/usehooks";
import { memo, PropsWithChildren, useCallback, useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { useTree } from "../../Hooks/useTree";
import { NodeData } from "../../Types/NodeData";
import { PortTypeDefinitions } from "../../Types/PortTypeDefinitions";
import { PortConnection } from "../../Types/PortConnection";
import { ButtonGroup } from "../StyledComponents/ButtonGroup";
import { InvisibleButton } from "../Generics/Button";
import { DropdownRecordInput } from "../Generics/Inputs/DropdownInput";
import { Menu, MenuItem } from "@szhsin/react-menu";
import { ParameterProxy } from "../../Types/ParameterProxy";
import { useDialog } from "../../Hooks/useDialog";
import { focusCameraOnNode } from "../../Utils/ui/resetCamera";
import { SettingComponents } from "../Settings/SettingsComponents";
import { SettingComponent } from "../../Types/SettingComponent";

const ParameterProxyDiv = styled.div`
  display: block;
  position: absolute;
  top: 90px;
  right: 0px;
  width: 300px;
  aspect-ratio: 0.5;
  pointer-events: auto;
  background-color: var(--color-background-card);
  padding: var(--padding-small);
  border-radius: 10px;
  transition: transform 0.5s ease;

  @media (max-width: 840px) {
    width: 300px;
  }

  &.closed {
    transform: translateX(100%);
  }

  & > button {
    position: absolute;
    top: 25px;
    left: 0%;
    transform: translateX(-100%);
    border: none;
    padding: var(--padding-small);
    border-radius: var(--padding-small) 0 0 var(--padding-small);
    cursor: pointer;
    background-color: var(--color-background-card);

    &:hover {
      background-color: var(--color-background-button);
    }
  }

  & > div.body {
    display: flex;
    flex-direction: column;
    color: var(--color-text);
    overflow-y: auto;
    max-height: 70vh;

    & > .element {

        

        & > .header {
            display: flex;
            flex-wrap: nowrap;
            background: var(--color-background);
            border-radius: var(--border-radius-small);
            overflow-x: hidden;

            & input {
                display:none;
            }

            & span {
                overflow: hidden;
                flex: 1 1 0px;
                align-self: center;
                text-overflow: ellipsis;
                text-wrap: nowrap;
                padding: var(--padding-tiny);
            }
            & ${ButtonGroup} {
                gap: var(--padding-tiny);
                
            }

            & button {
                padding: var(--padding-tiny);
            }

            &.editing {
                & span {
                    display: none;
                }
                & input {
                    display:block;
                }
            }

        }

        & .input {
            display: flex;
            flex-direction: row;
            align-items: center;
            background: color-mix(in srgb, var(--color-property), transparent 90%);
            border: 1px solid color-mix(in srgb, var(--color-property), transparent 50%);
            padding: var(--padding-tiny);
            border-radius: var(--border-radius-large);
            margin-top: var(--padding-small);
            margin-bottom: var(--padding-small);

            & svg {
                color: var(--color-property)
            }
        }

         & .setting {

            padding: var(--padding-tiny);
            
            margin-top: var(--padding-small);
            margin-bottom: var(--padding-small);

           
        }
    }
  }
`;

export const ParameterProxyView = memo(() => {
    const [isOpen, toggle] = useToggle(false);
    const onCLick = useCallback(() => toggle(), [toggle]);
    return (
        <ParameterProxyDiv className={isOpen ? "open" : "closed"}>
            <button onClick={onCLick}>
                <IconSettings></IconSettings>
            </button>
            <ParameterProxyContent />
        </ParameterProxyDiv>
    );
});

function ConnectedError() {
    return (<span className="connected">
        This port is connected to another node
    </span>);
}

function PortInput({ port, node }: { port: PortConnection, node: NodeData }) {
    const portDescription = PortTypeDefinitions[port.type];
    const Icon = portDescription.icon;
    const setNodeInputValue = useTree((state) => state.setNodeInputValue);
    const onChangeValue = useCallback((v: any) => setNodeInputValue(node.id, port.id, v), [])

    let PortSettings = portDescription.inlineInput;
    if (port.options) {
        return <DropdownRecordInput value={port.ownValue}
            onChange={onChangeValue}
            options={port.options}
            constrains={port.constrains}></DropdownRecordInput>
    }
    if (port.altenateInput && portDescription.alternateInput?.[port.altenateInput]) {
        PortSettings = portDescription.alternateInput[port.altenateInput];
    }
    if (!PortSettings) {
        return null;
    }

    return (<PortSettings
        value={port.ownValue}
        onChange={onChangeValue}
        constrains={port.constrains}
    />);
}

function SettingInput({ proxy, node }: { proxy: ParameterProxy, node: NodeData }) {
    const getNodeTypeDefinition = useTree((state) => state.getNodeTypeDefinition);
    const globalSettings = useTree((state) => state.globalSettings);
    const setNodeSetting = useTree((state) => state.setNodeSetting);
    const setGlobalSetting = useTree((state) => state.setGlobalSetting);
    const definition = getNodeTypeDefinition(node);
    const setting = definition.settings.find(e => e.id === proxy.property);

    if (!setting) {
        return;
    }
    const DefinedComponent = SettingComponents[setting.type] as SettingComponent<any>;
    const isGlobal = setting.globalKey !== undefined || node.overrideGlobalSetting?.[setting.id];
    const globalKey = (setting.globalKey || node.overrideGlobalSetting?.[setting.id]) as string;
    const value = isGlobal ?
        (globalSettings[globalKey] === undefined && "defaultValue" in setting ? setting.defaultValue : globalSettings[globalKey]) :
        node.settings[setting.id];
    const changeMethod = isGlobal ? (value: any) => setGlobalSetting(globalKey, value) : (value: any) => setNodeSetting(node.id, setting.id, value);

    return (<DefinedComponent.UI
        value={value}
        def={setting}
        onChange={changeMethod}
        node={node}
    />);
}

const GenericParameterView = ({ children, proxy }: { proxy: ParameterProxy } & PropsWithChildren) => {
    const fieldRef = useRef<HTMLInputElement>(null);
    const update = useTree(state => state.updateParameterProxy);
    const remove = useTree(state => state.removeParameterProxy);

    const [isNameEditing, setNameEditing] = useState(false);

    const onRemove = useCallback(() => {
        useDialog.getState().openConfirm((v) => {
            if (v) {
                remove(proxy)
            }
        }, `Delete ${proxy.name}?`)

    }, [proxy, remove])

    const onRename = useCallback((s: string) => {
        update({ ...proxy, name: s })

    }, [proxy, update])

    const onFocus = useCallback(() => {
        focusCameraOnNode(proxy.node);

    }, [proxy])

    useEffect(() => {
        if (isNameEditing && fieldRef.current) {
            fieldRef.current.focus();
        }
    }, [isNameEditing])

    return <div className={`element `}>
        <div className={`header ${isNameEditing ? "editing" : ""}`}>

            <span>{proxy.name}</span>
            <input ref={fieldRef} value={proxy.name} onChange={e => onRename(e.target.value)} onBlur={() => setNameEditing(false)}></input>
            <ButtonGroup>
                <InvisibleButton onClick={() => setNameEditing(true)} icon={IconEdit} />
                <InvisibleButton onClick={onFocus} icon={IconEye} />
                <Menu menuButton={<InvisibleButton icon={IconMenu} />}>
                    <MenuItem>Move Up</MenuItem>
                    <MenuItem>Move Down</MenuItem>
                    <MenuItem onClick={onRemove}>Delete</MenuItem>
                </Menu>
            </ButtonGroup>
        </div>
        {children}
    </div>
}

const InputParameterView = ({ node, port, proxy }: { node: NodeData, port: PortConnection, proxy: ParameterProxy }) => {
    const portDescription = PortTypeDefinitions[port.type];
    const Icon = portDescription.icon;
    return <GenericParameterView proxy={proxy}>
        <div className={`input  ${port.type}`}>
            <Icon></Icon>
            {port.hasConnection ? <ConnectedError /> : <PortInput port={port} node={node} />}
        </div>
    </GenericParameterView>
}

const SettingParameterView = ({ node, proxy }: { node: NodeData, proxy: ParameterProxy }) => {

    return <GenericParameterView proxy={proxy}>
        <div className={`setting `}>
            <SettingInput node={node} proxy={proxy} />
        </div>
    </GenericParameterView>
}

export const ParameterProxyContent = memo(() => {
    const nodes = useTree((state) => state.nodes);
    const parameterProxies = useTree((state) => state.parameterProxies);

    return (
        <div className="body">
            {
                parameterProxies.map(proxy => {
                    const data = nodes[proxy.node];
                    if (!data) {
                        return null;
                    }
                    if (proxy.type === "input") {

                        const pp = data.dataInputs[proxy.property];
                        if (!pp) {
                            return null;
                        }
                        return <InputParameterView key={`${proxy.node} , ${proxy.type} , ${proxy.property}`} node={data} port={pp} proxy={proxy} />

                    } else {
                        return <SettingParameterView key={`${proxy.node} , ${proxy.type} , ${proxy.property}`} node={data} proxy={proxy} />
                    }
                })
            }
        </div>
    );
});
