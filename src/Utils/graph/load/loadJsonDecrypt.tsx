import createClient from "json-url";
import { useTree } from "../../../Hooks/useTree";
import { SketchSave } from "../../../Types/SketchTemplate";
import { closeAllPopup } from "../../../Actions/navigationAction";

export async function loadJsonDecrypt(parse: any) {
    const codec = createClient("lzma");
    const result = await codec.decompress(parse);
    if (result) {
        useTree.getState().loadTemplate(result as SketchSave);
        window.history.replaceState(null, "", "/");
        closeAllPopup();
    }
}

export async function compressSketchJson(sketch: SketchSave): Promise<string> {
    const codec = createClient("lzma");
    return await codec.compress(sketch);
}
