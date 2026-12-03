import { PlayerPrefExport } from "../../Types/PlayerPrefStore";


type UpgradeFunction = (sketch: PlayerPrefExport) => PlayerPrefExport;

const UPGRADES: UpgradeFunction[] = [
    (sketch) => { return sketch },
    (sketch) => {
        if (sketch.colorPairing) {
            Object.entries(sketch.colorPairing).forEach(([name, v]) => {
                if (sketch.palettes[name] && JSON.stringify(v) !== JSON.stringify(sketch.palettes[name])) {
                    sketch.palettes[`${name}_2`] = v;
                } else {
                    sketch.palettes[name] = v;
                }
            })
        }
        return sketch;

    }

];

export const PLAYER_PREF_VERSION = UPGRADES.length;

export function upgradePlayerPrefData(pref: PlayerPrefExport) {
    const templateVersion = pref.version || 0;
    if (templateVersion === PLAYER_PREF_VERSION) {
        return pref;
    }
    if (templateVersion > PLAYER_PREF_VERSION) {
        throw new Error("Sketch is incompatible with this version of node painter. Please upgrade node Painter");
    }
    for (let i = templateVersion; i < UPGRADES.length; i++) {
        pref = UPGRADES[i](pref);
    }
    pref.version = PLAYER_PREF_VERSION;
    return pref;
}
