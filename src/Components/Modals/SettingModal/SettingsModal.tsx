import styled from "styled-components";
import { IconSettings } from "@tabler/icons-react";
import { useState } from "react";
import { TagList } from "../../Generics/CategoryButton";
import { Modal } from "../../Modal";
import { SavedPaletteEditor } from "./SavedPaletteEditor";
import { SavedGradientEditor } from "./SavedGradientEditor";
import { usePlayerPref } from "../../../Hooks/usePlayerPref";
import { NodeData } from "../../../Types/NodeData";
import { PaletteSetting } from "../../Settings/PaletteSetting";
import { SavedSnippetEditor } from "./SavedSnippetEditor";
import { ExportSettingEditor } from "./ExportSettingEditor";
import { MiscSettingEditor } from "./MiscSettingEditor";
import { RemoteStorageSettingEditor } from "./RemoteStorageSettingEditor";
import { SavedPairingEditor } from "./SavedPairingEditor";

const MainDiv = styled.div`
width: 100%;
    //overflow: hidden;
    height: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  align-content: stretch;
  align-self: stretch;
  flex: 0 0 auto;
  gap: 10px;
  

  section:has(&) {
        overflow: hidden;
    }

  & .content {
    display: flex;
    flex-direction: column;
    gap: var(--padding-small);
    flex-shrink: 1;
    flex-grow: 1;
    flex: 1 1 500px;
    overflow-y: auto;
    scrollbar-width: thin;
   
  }
   & .setting-tab-content {
    }
`;

enum Section {
    DefaultPalette = "Default Palette",
    SavedPalette = "SavedPalette",
    SavedPairing = "SavedPairing",
    SavedGradient = "SavedGradient",
    SavedSnippet = "SavedSnippet",
    Misc = "Misc",
    ExportSetting = "ExportSetting",
    RemoteStorage = "RemoteStorage",
}

const DefaultPaletteEdition = () => {
    const colorPreset = usePlayerPref((state) => state.colorPreset);
    const setColorPreset = usePlayerPref((state) => state.setColorPreset);

    return (
        <div className="setting-tab-content">
            <PaletteSetting.UI value={colorPreset}
                onChange={setColorPreset}
                def={{ id: "colorPreset", defaultValue: [], type: "palette" }}
                node={null as unknown as NodeData} />
        </div>

    );
};



const SectionComponent: { [key in Section]: () => JSX.Element } = {
    [Section.DefaultPalette]: DefaultPaletteEdition,
    [Section.SavedPalette]: SavedPaletteEditor,
    [Section.SavedPairing]: SavedPairingEditor,
    [Section.SavedGradient]: SavedGradientEditor,
    [Section.SavedSnippet]: SavedSnippetEditor,
    [Section.Misc]: MiscSettingEditor,
    [Section.RemoteStorage]: RemoteStorageSettingEditor,
    [Section.ExportSetting]: ExportSettingEditor,
};

export function SettingsModal({ close }: { close: () => void }) {
    const [section, setSection] = useState(Section.DefaultPalette);
    const Body = SectionComponent[section];

    return (
        <Modal
            size="large"
            onClose={close}
            title="Settings"
            icon={IconSettings}>
            <MainDiv>
                <TagList
                    options={Object.fromEntries(Object.values(Section).map((tag) => [tag, section === tag]))}
                    onClick={(tag) => setSection(tag as Section)}></TagList>
                <div className="content">
                    <Body />
                </div>
            </MainDiv>
        </Modal>
    );
}
