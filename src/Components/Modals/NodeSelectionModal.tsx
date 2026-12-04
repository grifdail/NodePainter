import { Menu, MenuItem, MenuRadioGroup } from "@szhsin/react-menu";
import { IconPlus, IconSearch, IconSortDescending } from "@tabler/icons-react";
import { FormEvent, useCallback, useMemo, useState } from "react";
import styled from "styled-components";
import { useShallow } from "zustand/react/shallow";
import { useNodeSelectionModal } from "../../Hooks/useNodeSelectionModal";
import { usePlayerPref } from "../../Hooks/usePlayerPref";
import { usePortSelection } from "../../Hooks/usePortSelection";
import { useTree } from "../../Hooks/useTree";
import { useViewbox } from "../../Hooks/useViewbox";
import { NodeDefinition } from "../../Types/NodeDefinition";
import { NodeTagPriority, NodeTags } from "../../Types/NodeTags";
import { PlayerPrefStore } from "../../Types/PlayerPrefStore";
import { PortType } from "../../Types/PortType";
import { portTypesWithTags } from "../../Types/PortTypeDefinitions";
import { InvisibleButton } from "../Generics/Button";
import { TagList } from "../Generics/CategoryButton";
import { SearchForm } from "../Generics/SearchForm";
import { Modal } from "../Modal";
import { NodePreview } from "../NodePreview";
import { Input } from "../StyledComponents/Input";
import { portListIncludeType } from "./portListIncludeType";
import { setNodeVariantType } from "../../Utils/graph/modification/setNodeVariantType";
import { CategorySection, CategorySectionRoot } from "../Generics/CategorySection";

const NodeList = styled.section`
    grid-column: 2 /3;
  display: flex;
  flex-direction: column;
  justify-content: stretch;
  overflow: hidden;
  gap: var(--padding-small);
`;

const AddModalDiv = styled.div`
  display: grid;
  padding: 0;
  margin: 0;
  
  width: 100%;
  height: 500px;
  gap: var(--padding-large);
  grid-template-columns: 200px 1fr;
  grid-template-rows: max-content 1fr;

  & ${SearchForm} {
    grid-column: 1 /3;
    grid-row: 1/2;
  }

  & ${CategorySectionRoot} {
    grid-column: 1/2;
    grid-row: 2/3;

    overflow-y: auto;
  }

  & ${NodeList} {
    grid-column: 2/3;
    grid-row: 2/3;
    overflow-y: auto;
  }

    @media (max-width: 840px), (max-height: 500px) {
        grid-template-columns: 1fr;
        grid-template-rows: max-content 1fr minmax(min-content, 100px) ;
        height: 85vh;

        & ${SearchForm} {
            grid-column: 1 /2;
            grid-row: 1/2;
        }

        & ${CategorySectionRoot} {
            grid-column: 1/2;
            grid-row: 3/4;

            overflow-y: auto;
            display: grid;
            grid-template-columns: repeat(5, max-content);
            grid-template-rows: 30px;
        }

        & ${NodeList} {
            grid-column: 1/2;
            grid-row: 2/3;
            overflow-y: auto;
        }
  }
`;



export type SearchTermData = {
    tags: string[];
    name: string;
    output: PortType | null;
    input: PortType | null;
};

const TagRegex = /tag:(\w+)/gi;
const OutputRegex = new RegExp(`output:(${portTypesWithTags(["common"]).join("|")})`, "gi");
const InputRegex = new RegExp(`input:(${portTypesWithTags(["common"]).join("|")})`, "gi");

const parseSearchTerm = (raw: string): SearchTermData => {
    const base = raw.trim().toLowerCase();
    const resultTag = Array.from(base.matchAll(TagRegex));
    const output = OutputRegex.exec(base);
    const input = InputRegex.exec(base);
    return {
        name: base.replaceAll(TagRegex, "").replaceAll(OutputRegex, "").replaceAll(InputRegex, "").trim(),
        tags: resultTag.map((r) => r[1]),
        output: output ? (output[1] as PortType) : null,
        input: input ? (input[1] as PortType) : null,
    };
};

export function NodeSelectionModal({ close }: { close: () => void }) {
    const a = extractFilteredEdgeTypeFromEditedEdge();
    const [searchTermRaw, setSearchTerm] = useState(a);
    const searchTerm = useMemo(() => parseSearchTerm(searchTermRaw), [searchTermRaw]);
    const nodeFav = usePlayerPref();
    const editingType = useTree((state) => state.getCustomNodeEditingType());
    const treeShaderLib = useTree(useShallow((state) => state.getNodeLibrary()));
    const nodeLibrary = useMemo(
        () =>
            Object.values(treeShaderLib).filter((item) => {
                if (item.hideInLibrary) {
                    return false;
                }
                const isShader = editingType === "shader" || editingType === "shaderMaterial";
                if (isShader && item.getShaderCode === undefined) {
                    return false;
                }
                if (!isShader && item.getData === undefined && item.executeAs == null) {
                    return false;
                }
                if (item.onlyAvailableIn && !item.onlyAvailableIn.includes(editingType)) {
                    return false;
                }
                return true;
            }),
        [editingType, treeShaderLib]
    );

    const filteredList = useMemo(
        () =>
            nodeLibrary.filter((item) => {
                if (searchTerm.tags.length > 0) {
                    for (const target of searchTerm.tags) {
                        if (!item.tags.some((tag) => tag.toLowerCase() === target)) {
                            return false;
                        }
                    }
                }
                if (searchTerm.input) {
                    if (typeof item.hasInput === "function") {
                        if (!item.hasInput(searchTerm.input, item)) {
                            return false;
                        }
                    } else if (!portListIncludeType(item.dataInputs, searchTerm.input)) {
                        return false;
                    }
                }
                if (searchTerm.output) {
                    if (typeof item.hasOutput === "function") {
                        if (!item.hasOutput(searchTerm.output, item)) {
                            return false;
                        }
                    } else if (!portListIncludeType(item.dataOutputs, searchTerm.output)) {
                        return false;
                    }
                }

                return searchTerm.name.length === 0 || item.id.toLowerCase().replaceAll(/\W/gi, "").includes(searchTerm.name) || item.label?.toLowerCase().includes(searchTerm.name) || item.alias?.toLowerCase().includes(searchTerm.name);
            }),
        [nodeLibrary, searchTerm]
    );
    const finalList = useMemo(() => sortNodeList(nodeFav, filteredList, searchTerm.name.length === 0), [filteredList, nodeFav, searchTerm]);

    const tags = useMemo(
        () =>
            nodeLibrary
                .flatMap((item) => item.tags) // Get the tags from all the node in the library
                .filter((value, index, array) => array.indexOf(value) === index),
        [nodeLibrary] // Remove duplicate // Everytime the librairy has change
    );

    const addNode = useTree((state) => state.addNode);

    const onClickNode = useCallback(
        (node: NodeDefinition) => {
            const view = useViewbox.getState();
            const modalInfo = useNodeSelectionModal.getState().targetPosition;
            const target = modalInfo || ([view.x + window.innerWidth * 0.5 * view.scale, view.y + window.innerHeight * 0.5 * view.scale] as const);
            let targetTypeChange: PortType | null = searchTerm.input && node.hasInput ? node.hasInput(searchTerm.input, node) : null;
            if (searchTerm.output && node.hasOutput) {
                targetTypeChange = node.hasOutput(searchTerm.output, node);
            }
            addNode(node.id, ...target, (n, d) => {
                setNodeVariantType(n, d, targetTypeChange);
                if (node.onManualCreation) {
                    node.onManualCreation(n);
                }
            });
            nodeFav.markNodeAsUsed(node.id);
            close();
        },
        [addNode, close, nodeFav, searchTerm.input, searchTerm.output]
    );

    function onSubmitSearch(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();
        if (finalList && finalList.length > 0) {
            onClickNode(finalList[0]);
        }
    }

    function toggleTag(tag: string): void {
        const key = `tag:${tag.toLowerCase()}`;
        const regexKey = new RegExp(key, "gi");
        if (searchTermRaw.match(regexKey)) {
            setSearchTerm(searchTermRaw.replaceAll(regexKey, "").trim());
        } else {
            setSearchTerm(`${searchTermRaw.trim()} ${key}`);
        }
    }

    return (
        <Modal
            title="Add a new node"
            icon={IconPlus}
            onClose={close}
            size="small">
            <AddModalDiv>
                <SearchForm onSubmit={onSubmitSearch}>
                    <span>
                        <IconSearch> </IconSearch>
                        <Input onChange={(e) => setSearchTerm(e.target.value)}
                            value={searchTermRaw}
                            placeholder="filter..."
                            autoFocus />
                    </span>

                    <Menu
                        menuButton={
                            <InvisibleButton
                                icon={IconSortDescending}
                                type="button"
                            />
                        }
                        portal>
                        <MenuRadioGroup value={nodeFav.nodeSorting}>
                            <MenuItem
                                type="radio"
                                value="featured"
                                onClick={() => nodeFav.setSorting("featured")}>
                                Featured
                            </MenuItem>
                            <MenuItem
                                type="radio"
                                value="name"
                                onClick={() => nodeFav.setSorting("name")}>
                                Name
                            </MenuItem>
                            <MenuItem
                                type="radio"
                                value="last"
                                onClick={() => nodeFav.setSorting("last")}>
                                Last used
                            </MenuItem>
                            <MenuItem
                                type="radio"
                                value="most"
                                onClick={() => nodeFav.setSorting("most")}>
                                Most used
                            </MenuItem>
                        </MenuRadioGroup>
                    </Menu>
                </SearchForm>
                <CategorySection
                    options={Object.fromEntries(tags.map((tag) => [tag, searchTerm.tags.includes(tag.toLowerCase())]))}
                    onClick={toggleTag}
                    useShrink
                    sort={(a, b) => (NodeTagPriority[a as NodeTags] || 0) - (NodeTagPriority[b as NodeTags] || 0)}
                />
                <NodeList>
                    {finalList.map((item) => (
                        <NodePreview
                            node={item}
                            key={item.id}
                            onClick={onClickNode}
                            onFav={() => nodeFav.toggleFav(item.id)}
                            isFav={nodeFav.favNodes.includes(item.id)}
                        />
                    ))}
                </NodeList>
            </AddModalDiv>
        </Modal>
    );
}
function extractFilteredEdgeTypeFromEditedEdge() {
    const selectedNode = usePortSelection.getState();
    let a = "";
    if (selectedNode.hasSelection) {
        if (selectedNode.location === "input") {
            a = `output:${selectedNode.type} `;
        }
        if (selectedNode.location === "output") {
            return `input:${selectedNode.type} `;
        }
    }
    return a;
}

function sortNodeList(nodeFav: PlayerPrefStore, filteredList: NodeDefinition[], useFavSorting: boolean = true) {
    const favSorting = useFavSorting ? compareFav(nodeFav) : () => 0;
    const lastSorting = (a: NodeDefinition, b: NodeDefinition) => (nodeFav.nodesLastUsedDates[b.id] || 0) - (nodeFav.nodesLastUsedDates[a.id] || 0);
    const mostSorting = (a: NodeDefinition, b: NodeDefinition) => (nodeFav.nodesUseCount[b.id] || 0) - (nodeFav.nodesUseCount[a.id] || 0);
    const featuredSorting = (a: NodeDefinition, b: NodeDefinition) => (b.featureLevel || 0) - (a.featureLevel || 0);
    const idSorting = (a: NodeDefinition, b: NodeDefinition) => a.id.toLowerCase().localeCompare(b.id.toLowerCase());
    if (nodeFav.nodeSorting === "last") {
        filteredList.sort(sortWithPriority(favSorting, lastSorting, featuredSorting));
    } else if (nodeFav.nodeSorting === "most") {
        filteredList.sort(sortWithPriority(favSorting, mostSorting, featuredSorting));
    } else if (nodeFav.nodeSorting === "featured") {
        filteredList.sort(sortWithPriority(favSorting, featuredSorting, idSorting));
    } else {
        filteredList.sort(sortWithPriority(favSorting, idSorting, featuredSorting));
    }
    return filteredList;
}

function compareFav(nodeFav: PlayerPrefStore) {
    return (a: NodeDefinition, b: NodeDefinition) => {
        const aIsFav = nodeFav.favNodes.includes(a.id);
        const bIsFav = nodeFav.favNodes.includes(b.id);
        if (aIsFav === bIsFav) {
            return 0;
        } else {
            return aIsFav ? -1 : 1;
        }
    };
}

function sortWithPriority<T>(...comparator: ((a: T, b: T) => number)[]) {
    return (a: T, b: T) => {
        for (const element of comparator) {
            const result = element(a, b);
            if (result !== 0) {
                return result;
            }
        }
        return 0;
    };
}

