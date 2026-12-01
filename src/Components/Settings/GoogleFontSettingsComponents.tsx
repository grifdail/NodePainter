import { useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { SettingComponent } from "../../Types/SettingComponent";
import { GoogleFontSettingDefinition } from "../../Types/SettingDefinition";
import { SettingProps } from "../../Types/SettingProps";
import { DropdownInput } from "../Generics/Inputs/DropdownInput";
import { Fieldset } from "../StyledComponents/Fieldset";
import { TextInput } from "../Generics/Inputs/TextInput";

const GOOGLE_FONT_API_KEY = "AIzaSyDRTH6FzGJa0x6lxHGe3oS26leDs0q7eZw"

type fontFamilyData = {
    "family": string,
    "version": string,
    "lastModified": string,
    "files": {
        "regular": string
    },
    "category": "sans-serif",
    "kind": "webfonts#webfont"
}

const StyledDiv = styled.div`
    
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--padding-small);

    & text-area {
        align-self: stretch;
        flex: 1 1 auto;
        resize: none;
    }
`


export const GoogleFontSetting: SettingComponent<GoogleFontSettingDefinition> = {
    UI: function GradientSetting({ onChange, value, def }: SettingProps<GoogleFontSettingDefinition>) {
        const fontName = value as string;

        const [allFonts, setAllFonts] = useState<fontFamilyData[]>();
        const [filter, setFilter] = useState<string>("");
        const fontData = useMemo(() => Object.fromEntries(allFonts?.map(f => [f.family, f.files.regular]) || []), [allFonts])
        const allFontNames = useMemo(() => Object.keys(fontData), [allFonts])
        const filteredNames = useMemo(() => allFontNames.filter(a => a.toLowerCase().replaceAll(" ", "").includes(filter.toLowerCase())), [allFontNames, filter])

        useEffect(() => {

            const loadAllFont = async () => {
                const result = await fetch(`https://www.googleapis.com/webfonts/v1/webfonts?key=${GOOGLE_FONT_API_KEY}&sort=popularity`);
                const fontJson = await result.json();
                setAllFonts(fontJson.items)
            }
            loadAllFont();

        }, [])

        useEffect(() => {
            const t = fontData[fontName];
            if (t) {
                const font = new FontFace(fontName, `url("${t}")`);
                document.fonts.add(font);
                font.load();
                return () => document.fonts.delete(font);
            }
            return () => { }

        }, [fontData, fontName])

        return (
            <StyledDiv>
                <textarea style={{ fontFamily: fontName }} defaultValue={"The quick brown fox jumps over the lazy dog"}>

                </textarea>
                <Fieldset label="filter" input={TextInput} value={filter} onChange={e => setFilter(e)}></Fieldset>
                <DropdownInput onChange={onChange} value={fontName} options={filteredNames}></DropdownInput>
            </StyledDiv>
        );
    },
    getSize: function (value, def): number {
        return 128;
    }
}

