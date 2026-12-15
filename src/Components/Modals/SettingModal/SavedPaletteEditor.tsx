import { useCallback, useMemo, useState } from "react";
import { usePlayerPref } from "../../../Hooks/usePlayerPref";
import { PalettePreview } from "../../Settings/ChildComponents/ColorPreview";
import styled from "styled-components";
import { ColorPalette, createColor } from "../../../Types/vectorDataType";
import { PaletteSetting } from "../../Settings/PaletteSetting";
import { NodeData } from "../../../Types/NodeData";
import { Button, InvisibleButton } from "../../Generics/Button";
import { SearchForm } from "../../Generics/SearchForm";
import { IconPlus, IconSearch } from "@tabler/icons-react";
import { Input } from "../../StyledComponents/Input";
import { useDialog } from "../../../Hooks/useDialog";
import { ButtonGroup } from "../../StyledComponents/ButtonGroup";
import { groupPaletteBySize, PaletteSizeGrouping } from "../../../Data/Palettes";
import { TagList } from "../../Generics/CategoryButton";
import { NodeDefinition } from "../../../Types/NodeDefinition";

const NodeList = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: stretch;
  overflow: auto;
  gap: var(--padding-small);
  container-type: inline-size;
`;

const StyledButton = styled.div`
  background: var(--color-background-card);
  color: var(--color-text);
  border: none;
  border-radius: var(--border-radius-small);
  padding: 10px;
  box-sizing: 10px;
  //aspect-ratio: 2;
  display: flex;
  flex-direction: row;
  gap: 10px;
  align-items: center;
  position: relative;
  cursor: pointer;
  white-space: nowrap;

@container (width < 500px) {
  & {
    flex-direction: column;
    align-items: stretch;

    & ${ButtonGroup} {
        justify-content: stretch;

        & > button {
            flex: 1 1 auto;
        }
    }
  }
}

  & .label {
    margin: 0;
    text-align: left;
    color: var(--color-text-minor);
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;

    width: 120px;


  }

  & .spacer {
    flex: 1 1 0px;
  }

  & .fav {
    color: var(--color-text-minor);
  }

  & > svg {
    flex: 0 0 auto;
  }
`;

function SketchButton({ onClick, value, onDelete, name, onChange, isSelected }: { value: ColorPalette; onClick: () => void; onDelete: () => void; onChange: (value: ColorPalette) => void; name: string; isSelected: boolean }) {
    return (
        <>
            <StyledButton>
                <div className="label" data-tooltip-id="tooltip"
                    data-tooltip-content={name}>{name}</div>
                <PalettePreview palette={value} />
                <span className="spacer" />
                <ButtonGroup>                <Button onClick={onClick} label="Edit" />
                    <Button onClick={onDelete} label="Delete" /></ButtonGroup>

            </StyledButton>
            {isSelected && <PaletteSetting.SettingUI
                value={value}
                onChange={onChange}
                def={{ id: "colorPreset", defaultValue: [], type: "own-setting" }}
                node={null as unknown as NodeData}
                nodeDef={null as unknown as NodeDefinition}
            />}
        </>
    );
}

export const SavedPaletteEditor = () => {
    const savedPalettes = usePlayerPref((pref) => pref.palettes);
    const setSavedPalette = usePlayerPref((pref) => pref.savePalette);
    const removePalette = usePlayerPref((pref) => pref.removePalette);
    const [openedPalette, setOpenPalette] = useState<null | string>(null);
    const [searchTermRaw, setSearchTerm] = useState("");

    const [sizeFilter, setSizeFilter] = useState<"all" | keyof PaletteSizeGrouping>("all");
    const sizeFilteredPalette = useMemo(() => {
        if (sizeFilter === "all") {
            return savedPalettes;
        } else {
            return groupPaletteBySize(savedPalettes)[sizeFilter];
        }
    }, [savedPalettes, sizeFilter])

    const filteredPaletted = useMemo(() => Object.entries(sizeFilteredPalette).filter(([key]) => {
        return searchTermRaw.trim().length === 0 || key.toLowerCase().includes(searchTermRaw.trim().toLowerCase());
    }), [sizeFilteredPalette, searchTermRaw])


    const onClickAdd = useCallback(() => {
        useDialog.getState().openPrompt((data) => {
            if (savedPalettes[data]) {
                useDialog.getState().openConfirm((confirmed) => {
                    if (confirmed) {
                        setSizeFilter("all")
                        setOpenPalette(data);
                        setSavedPalette(data, [createColor(0, 0, 0, 1), createColor(1, 1, 1, 1)]);
                    }

                }, `A palette named '${data}' already exist.`)
            } else {
                setSavedPalette(data, [createColor(0, 0, 0, 1), createColor(1, 1, 1, 1)]);
                setOpenPalette(data);
                setSizeFilter("all")
            }

        });
    }, [savedPalettes, setSavedPalette]);


    return (
        <>
            <SearchForm onSubmit={(e) => e.preventDefault()}>
                <TagList options={{
                    pair: sizeFilter === "pair",
                    trio: sizeFilter === "trio",
                    palette: sizeFilter === "palette",
                    full: sizeFilter === "full",
                }} onClick={name => { setSizeFilter(name === sizeFilter ? "all" : name as keyof PaletteSizeGrouping) }}></TagList>
                <span>
                    <IconSearch> </IconSearch>
                    <Input onChange={(e) => setSearchTerm(e.target.value)} value={searchTermRaw} placeholder="filter..." autoFocus />
                </span>

            </SearchForm>
            <NodeList>
                {
                    filteredPaletted
                        .map(([key, value]) => (
                            <SketchButton
                                onDelete={() => {
                                    removePalette(key);
                                }}
                                key={key}
                                name={key}
                                onChange={(value) => setSavedPalette(key, value)}
                                isSelected={openedPalette === key}
                                onClick={() => setOpenPalette(openedPalette === key ? null : key)}
                                value={value}
                            />
                        ))}
            </NodeList>
            <ButtonGroup $forceStretch vertical>
                <Button label="Add" onClick={onClickAdd} icon={IconPlus} />
            </ButtonGroup>
        </>
    );
};

