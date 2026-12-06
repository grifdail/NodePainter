import { useHotkeys } from "react-hotkeys-hook";
import { openNodeCreationModal, openSketchMenu } from "../Actions/navigationAction";
import { GetNodeHeight } from "../Components/Graph/GetNodeHeight";
import { NodeDefinition } from "../Types/NodeDefinition";
import { extractSnipet } from "../Utils/graph/modification/snippets";
import { saveSketchWithNamePrompt, useAllSavedSketch } from "./db";
import { useSelection } from "./useSelection";
import { toastSuccess } from "./useToast";
import { useTree } from "./useTree";

export const useGraphHotkey = () => {
    const [, saveSketch] = useAllSavedSketch();
    useHotkeys("ctrl+alt+d", () => {
        const tree = useTree.getState();
        const nodeLibrary = Object.values(tree.getNodeLibrary()).filter((item) => {
            if (item.hideInLibrary) {
                return false;
            }
            return true;
        });
        const categories = nodeLibrary.reduce((old, value) => {
            let cat = /(?:([\w/]+)\/)?\w+$/gi.exec(value.id)?.[1];
            if (!cat) {
                cat = "noCat";
            }
            if (old[cat] === undefined) {
                old[cat] = [value];
            } else {
                old[cat].push(value);
            }
            return old;
        }, {} as { [key: string]: NodeDefinition[] });

        let y = 400;
        for (const cat in categories) {
            let x = 0;
            let height = 400;
            for (const node of categories[cat]) {
                const nodeData = tree.addNode(node.id, x, y);
                height = Math.max(GetNodeHeight(nodeData, node) + 100, height);
                x += 400;
                if (x > 10000) {
                    x = 0;
                    y += height;
                    height = 400;
                }
            }
            if (x > 0) {
                y += height + 200;
            }
        }
    });
    useHotkeys("shift+n", (e) => {
        e.preventDefault();
        openNodeCreationModal();
    });
    useHotkeys("delete", (e) => {
        e.preventDefault();
        useTree.getState().deleteNodes(useSelection.getState().nodes);
        useSelection.getState().clear();
    });
    useHotkeys("mod+d", (e) => {
        e.preventDefault();
        const tree = useTree.getState();
        const snippet = extractSnipet("copy", useSelection.getState().nodes, tree);
        tree.loadSnipets(snippet, snippet.offset[0] + 100, snippet.offset[1] + 100, tree.editedGraph, (newNodes) => {
            useSelection.getState().setSelection(Object.values(newNodes));
            toastSuccess("Selection successfully duplicated");
        });
    });
    useHotkeys("mod+a", (e) => {
        e.preventDefault();
        const state = useTree.getState();

        const toSelect = Object.values(state.nodes)
            .filter((node) => node.graph === state.editedGraph)
            .map((node) => node.id);

        useSelection.getState().setSelection(toSelect);
    });
    useHotkeys("mod+s", (e) => {
        e.preventDefault();
        saveSketchWithNamePrompt(saveSketch);
    });
    useHotkeys("mod+n", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openSketchMenu();
    });
};
