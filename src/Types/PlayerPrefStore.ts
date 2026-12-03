import { Snippet, SnippetCollection } from "../Utils/graph/modification/snippets";
import { ColorPairing, ColorPairingCollection, ColorPalette, Gradient, GradientCollection, PaletteCollection } from "./vectorDataType";

export type PlayerPrefExport = Pick<PlayerPrefStore, "favNodes" | "nodesLastUsedDates" | "nodesUseCount" | "nodeSorting" | "palettes" | "colorPairing" | "gradient" | "colorPreset" | "hasSeenIntroPopup" | "snippets"> & { version: number };
export type UITheme = "auto" | "light" | "dark" | "rose-pine-moon" | "rose-pine-dawn" | "css";

export type PlayerPrefStore = {
    authorName: string;
    favNodes: string[];
    nodesLastUsedDates: { [key: string]: number };
    nodesUseCount: { [key: string]: number };
    nodeSorting: SortingType;
    setSorting: (sorting: SortingType) => void;
    markNodeAsUsed: (id: string) => void;
    toggleFav: (id: string) => void;
    palettes: PaletteCollection;
    colorPairing: ColorPairingCollection;
    gradient: GradientCollection;
    savePalette: (name: string, palette: ColorPalette) => void;
    savePairing: (name: string, pairing: ColorPairing) => void;
    saveGradient: (name: string, gradient: Gradient) => void;
    removeGradient: (name: string) => void;
    removePairing: (name: string) => void;
    removePalette: (name: string) => void;
    removeFunction: (name: string) => void;
    colorPreset: ColorPalette;
    setColorPreset: (palette: ColorPalette) => void;
    setSeenIntro: () => void;
    hasSeenIntroPopup: boolean;
    theme: UITheme;
    setTheme: (theme: UITheme) => void;
    css: string;
    shortcutVisible: boolean;
    setShortcutVisible: (value: boolean) => void;
    setAuthorName: (name: string) => void;

    saveSnippet(name: string, snippet: Snippet): void;
    removeSnippet(name: string): void;
    snippets: SnippetCollection;
    getExportJson(): PlayerPrefExport;
    loadJson(saveData: PlayerPrefExport): void;
    loadDefaultPaletteCollection: () => void;
    resetNodeUsageInformation: () => void;
    removeDefaultPalettes: () => void;

    remoteStorageAutoSync: boolean;
    toggleRemoteStorageAutoSync: (state?: boolean) => void;

};
export type SortingType = "featured" | "name" | "last" | "most";
