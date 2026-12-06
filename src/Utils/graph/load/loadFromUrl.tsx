import { useTree } from "../../../Hooks/useTree";
import { SketchSave } from "../../../Types/SketchTemplate";
import { closeAllPopup } from "../../../Actions/navigationAction";

export async function loadFromUrl(encodedUrl: string | null) {
    if (!encodedUrl) {
        return null;
    }
    const request = await fetch(encodedUrl);
    if (request.ok) {
        const data = (await request.json()) as SketchSave;
        useTree.getState().loadTemplate(data);
        window.history.replaceState(null, "", "/");
        closeAllPopup();
    }
}
