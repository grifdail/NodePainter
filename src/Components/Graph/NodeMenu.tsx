import { Menu, MenuButton, MenuDivider, MenuItem, SubMenu } from "@szhsin/react-menu";
import { IconMenu2 } from "@tabler/icons-react";
import { useTree } from "../../Hooks/useTree";
import { NodeData } from "../../Types/NodeData";
import { NodeDefinition } from "../../Types/NodeDefinition";
import styled from "styled-components";
import { listChildOfNode } from "../../Utils/graph/modification/listChildOfNode";
import { useSelection } from "../../Hooks/useSelection";
import { memo, useCallback } from "react";
import { SettingDefinition } from "../../Types/SettingDefinition";

const StyledButton = styled(MenuButton)`
  border: none;
  background: none;
  width: 100%;
  height: 100%;
  display: block flex;
  align-items: center;
  justify-content: center;
  transform: scale(1);
  animation: transform 0.3s ease-in-out;

  &:hover {
    transform: scale(1.1);
    background: rgba(0, 0, 0, 0.2);
  }
`;

export const NodeMenu = memo(function NodeMenu({ node, def }: { node: NodeData; def: NodeDefinition }) {
    const duplicateNode = useTree((state) => state.duplicateNode);
    const deleteNode = useTree((state) => state.deleteNode);
    const resetNode = useTree((state) => state.resetNode);
    const sortAroundNode = useTree((state) => state.sortAroundNode);
    const executeCallback = useTree((state) => state.executeCallback);
    const reloadPort = useTree((state) => state.reloadPort);
    const updateInputVisibility = useCallback((port: string) => {
        executeCallback(node.id, node => node.dataInputs[port].hidden = !node.dataInputs[port].hidden);
    }, [executeCallback, node])
    const updateOutputVisibility = useCallback((port: string) => {
        executeCallback(node.id, node => node.dataOutputs[port].hidden = !node.dataOutputs[port].hidden);
    }, [executeCallback, node])
    const addToParameterView = useCallback((setting: SettingDefinition) => {
        const tree = useTree.getState()
        const name = `${setting.label || setting.id} - ${node.id}`
        tree.addParameterProxy({
            node: node.id,
            type: "setting",
            property: setting.id,
            name: name
        });
    }, [node.id])

    return (
        <foreignObject
            x="260"
            y="10"
            height="30"
            width="30"
            className="context-menu">
            <Menu
                portal
                menuButton={
                    <StyledButton>
                        <IconMenu2></IconMenu2>
                    </StyledButton>
                }>
                {() => {
                    const contextMenu = def.contextMenu && (typeof def.contextMenu === "function" ? def.contextMenu(node) : def.contextMenu);


                    return <><MenuItem
                        key="delete"
                        onClick={() => deleteNode(node.id)}>
                        Delete
                    </MenuItem>
                        <MenuItem
                            key="duplicate"
                            onClick={() => duplicateNode(node.id)}>
                            Duplicate
                        </MenuItem>
                        <MenuItem
                            key="reset"
                            onClick={() => resetNode(node.id)}>
                            Reset
                        </MenuItem>
                        {
                            !def.disablePortRefresh && <MenuItem
                                key="Reload Port"
                                onClick={() => reloadPort(node, def)}>
                                Reload Port
                            </MenuItem>
                        }
                        <MenuItem
                            key="sortAround"
                            onClick={() => sortAroundNode(node.id)}>
                            Sort Arount
                        </MenuItem>
                        <MenuItem
                            key="selectInput"
                            onClick={() => {
                                const child = listChildOfNode(node.id, useTree.getState().nodes);
                                useSelection.getState().setSelection([...Array.from(child), node.id]);
                            }}>
                            Select with all input nodes
                        </MenuItem>

                        <SubMenu label="Ports">
                            {
                                Object.entries(node.dataInputs).map(([key, fn]) => {
                                    return (
                                        <MenuItem
                                            type="checkbox"
                                            checked={!fn.hidden}
                                            key={key}
                                            onClick={() => updateInputVisibility(key)}>
                                            {key}
                                        </MenuItem>
                                    );
                                })
                            }
                            <MenuDivider></MenuDivider>
                            {
                                Object.entries(node.dataOutputs).map(([key, fn]) => {
                                    return (
                                        <MenuItem
                                            type="checkbox"
                                            checked={!fn.hidden}
                                            key={key}
                                            onClick={() => updateOutputVisibility(key)}>
                                            {key}
                                        </MenuItem>
                                    );
                                })
                            }
                        </SubMenu>
                        {
                            def.settings && <SubMenu label="Add settings to parameter menu">
                                {
                                    def.settings.map((setting) => {
                                        return (
                                            <MenuItem
                                                key={setting.id}
                                                onClick={() => addToParameterView(setting)}>
                                                {setting.label || setting.id}
                                            </MenuItem>
                                        );
                                    })
                                }

                            </SubMenu>
                        }


                        {
                            contextMenu && [
                                <MenuDivider key="divider" />,
                                ...Object.entries(contextMenu).map(([key, fn]) => {
                                    return (
                                        <MenuItem
                                            key={key}
                                            onClick={() => executeCallback(node.id, fn)}>
                                            {key}
                                        </MenuItem>
                                    );
                                }),
                            ]
                        }</>
                }}
            </Menu >
        </foreignObject >
    );
});

