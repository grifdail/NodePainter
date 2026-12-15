import { IconMessage } from "@tabler/icons-react";
import { NODE_WIDTH } from "../../Components/Graph/NodeVisualConst";
import { GraphAreaSetting } from "../../Components/Settings/GraphAreaSetting";
import { useSelection } from "../../Hooks/useSelection";
import { BoundingBox } from "../../Types/BoundingBox";
import { GraphArea } from "../../Types/GraphArea";
import { NodeData } from "../../Types/NodeData";
import { ContextMenuData, NodeDefinitionWithOwnSetting } from "../../Types/NodeDefinition";
import { TreeStore } from "../../Types/TreeStore";
import { getNodesInBoundingBox } from "../../Utils/graph/modification/getNodesInBoundingBox";
import { buildBoundingBoxAroundTreeNodes } from "../../Utils/ui/buildBoundingBox";

export const AreaCommentNode: NodeDefinitionWithOwnSetting = {
    id: "Misc/AreaComment",
    featureLevel: 10,
    description: "Leave a comment associated with a specific area of your graph.",
    icon: IconMessage,
    tags: ["Misc"],
    dataInputs: [],
    dataOutputs: [],
    settings: [{ id: "grapharea", type: "own-setting" }],
    getData() { },
    contextMenu() {
        const options: ContextMenuData = {
            "Select nodes in the area": (node: NodeData, tree: TreeStore) => {
                const area = node.settings.grapharea as GraphArea;
                selectNodeInAreas(area, node);
            },
        };
        const selection = useSelection.getState().nodes;
        if (selection.length >= 1) {
            options["Build Around Selection"] = (node: NodeData, tree: TreeStore) => {
                const boundingBox = buildBoundingBoxAroundTreeNodes([...selection], tree);
                const extended = boundingBox.bb.grow(50, 50, 50, 50);

                node.settings.grapharea = { x: extended.left, width: extended.width(), y: extended.top, height: extended.height(), color: node.settings.grapharea.color, name: node.settings.grapharea.name, relative: false };
            };
        }
        return options;
    },
    ...GraphAreaSetting
};
export function selectNodeInAreas(area: GraphArea, node: NodeData, includeSelf?: boolean) {
    const areaBoundingBox = !area.relative ? new BoundingBox(area.y, area.x + area.width, area.y + area.height, area.x) : new BoundingBox(area.y + node.positionY, area.x + node.positionX + NODE_WIDTH * 0.5 + area.width, area.y + node.positionY + area.height, area.x + node.positionX + NODE_WIDTH * 0.5);
    const nodes = getNodesInBoundingBox(areaBoundingBox);
    useSelection.getState().setSelection(includeSelf ? [...nodes, node.id] : nodes);
}
