import { ControlledMenu, MenuDivider, MenuItem, MenuState } from "@szhsin/react-menu";
import { IconFocusCentered, IconPlus } from "@tabler/icons-react";
import { useColorScheme } from "@uiw/react-use-colorscheme";
import { useCallback, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { openNodeCreationModal } from "../../Actions/navigationAction";
import { useNodeSelectionModal } from "../../Hooks/useNodeSelectionModal";
import { usePlayerPref } from "../../Hooks/usePlayerPref";
import { useTree } from "../../Hooks/useTree";
import { useViewbox } from "../../Hooks/useViewbox";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { idToNodeName } from "../../Utils/ui/idToNodeName";
import { resetCamera } from "../../Utils/ui/resetCamera";
import { AlignMenu } from "./AlignMenu";
import { SnippetSubMenu } from "./SnippetSubMenu";
import { useContextMenu } from "../../Hooks/useContextMenu";

export type GraphContextMenuProps = {
    onContextMenu: (e: any) => void;
    anchorPoint: { x: number; y: number };
    state: MenuState;
    onClose: () => void;
    filter: string;
    setFilter: (val: string) => void;
};

export function NodeMenuItem({ node, onClick }: { node: NodeDefinition; onClick: (node: NodeDefinition) => void }) {
    const Icon = node.icon;
    return (
        <MenuItem onClick={() => onClick(node)}>
            {Icon != null ? <Icon></Icon> : null}
            {node.label || idToNodeName(node.id)}
        </MenuItem>
    );
}

export function GraphContextMenu({ onContextMenu, anchorPoint, state, onClose, filter, setFilter }: GraphContextMenuProps) {
    const nodesLastUsedDates = usePlayerPref((state) => state.nodesLastUsedDates);
    const favNodes = usePlayerPref((state) => state.favNodes);
    const mostRecentSorting = useMemo(() => (a: NodeDefinition, b: NodeDefinition) => (nodesLastUsedDates[b.id] || 0) - (nodesLastUsedDates[a.id] || 0), [nodesLastUsedDates]);
    const isShader = useTree((state) => state.getCustomNodeEditingType() === "shader");
    const treeNodeLibrary = useTree(useShallow((state) => state.getNodeLibrary()));

    const nodeLibrary = useMemo(
        () =>
            Object.values(treeNodeLibrary).filter((item) => {
                if (item.hideInLibrary) {
                    return false;
                }
                return isShader ? item.getShaderCode !== undefined : item.getData !== undefined || item.executeAs != null;
            }),
        [treeNodeLibrary, isShader]
    );

    const clickWorldPosition = useMemo((): [number, number] => {
        const view = useViewbox.getState();
        return [view.x + anchorPoint.x * view.scale, view.y + anchorPoint.y * view.scale];
    }, [anchorPoint.x, anchorPoint.y]);

    const onClick = useCallback(
        (node: NodeDefinition) => {
            useTree.getState().addNode(node.id, ...clickWorldPosition);
            usePlayerPref.getState().markNodeAsUsed(node.id);
            onClose();
        },
        [onClose, clickWorldPosition]
    );

    const favoritedNode = useMemo(() => {
        return (nodeLibrary.filter((node) => favNodes.includes(node.id)) as any).toSorted(mostRecentSorting).slice(0, 5) as NodeDefinition[];
    }, [nodeLibrary, mostRecentSorting, favNodes]);

    const theme = useColorScheme();

    return (
        <ControlledMenu theming={theme} anchorPoint={anchorPoint} state={state} direction="right" onClose={onClose} overflow="auto">
            <MenuItem
                onClick={() => {
                    useNodeSelectionModal.getState().setTargetPosition(...clickWorldPosition);
                    openNodeCreationModal()
                }}
            >
                <IconPlus /> Add a new Node
            </MenuItem>
            {favoritedNode.length > 0 && <MenuDivider></MenuDivider>}
            {favoritedNode.map((item) => (
                <NodeMenuItem onClick={onClick} node={item} key={item.id} />
            ))}

            <MenuDivider></MenuDivider>
            <MenuItem onClick={() => resetCamera()}>
                <IconFocusCentered /> Reset Camera
            </MenuItem>
            <AlignMenu clickWorldPosition={clickWorldPosition}></AlignMenu>
            <MenuDivider></MenuDivider>
            <SnippetSubMenu worldPosition={clickWorldPosition}></SnippetSubMenu>
        </ControlledMenu>
    );
}
export function useGraphContextMenu(): GraphContextMenuProps {
    const oldProps = useContextMenu()
    const [filter, setFilter] = useState("");

    const onContextMenu = (e: any) => {
        if (typeof document.hasFocus === "function" && !document.hasFocus()) return;
        oldProps.onContextMenu(e);
        setFilter("");
    };
    return { ...oldProps, onContextMenu, filter, setFilter };
}
