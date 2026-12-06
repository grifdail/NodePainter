import debounce from 'debounce';
import JSZip from "jszip";
import { useCallback, useEffect, useState } from "react";
import { default as RM } from "remotestoragejs";
import { PlayerPrefExport } from "../Types/PlayerPrefStore";
import { SketchSave } from "../Types/SketchTemplate";
import { usePlayerPref } from "./usePlayerPref";
import { toastInfo } from "./useToast";


const rmInstance = new RM({
    logging: false,
    cache: false,
})
rmInstance.access.claim("node-painter", "rw");
const remoteFileRoot = rmInstance.scope("/node-painter/")

type RemoteSketchData = {
    name: string,
    time: number,
}


function getSketchRemotePath(name: string): string {
    return `sketches/${name.replaceAll(/[^a-zA-Z0-9-]+/gi, "_")}.json`;
}


export const useRemoteStorage = () => {
    const [isConnected, setIsConnected] = useState(rmInstance.connected)
    const [sketches, setSketches] = useState<RemoteSketchData[]>([])
    const [userAdress, setUserAdress] = useState(rmInstance?.remote?.userAddress)


    const syncSketches = useCallback(async () => {
        if (!rmInstance.connected) {
            return;
        }
        const items = await remoteFileRoot.getListing("sketches/") as Record<string, any>;
        const result = Object.entries(items).map(([item, value]) => ({ name: item.replace(/\.json$/gi, ""), time: new Date(value["Last-Modified"]).getTime() }))
        setSketches(result);
    }, [])

    useEffect(() => {
        const cbConnected = async () => {
            setIsConnected(true);
            setUserAdress(rmInstance.remote.userAddress);
            console.log(await remoteFileRoot.getListing())
        };
        const cbDisconnected = () => {
            setIsConnected(true)
        };
        rmInstance.addEventListener("connected", cbConnected)
        rmInstance.addEventListener("disconnected", cbDisconnected);
        syncSketches()
        return () => {
            rmInstance.removeEventListener("connected", cbConnected)
            rmInstance.removeEventListener("disconnected", cbDisconnected);
        }
    }, [syncSketches])


    const saveSketch = useCallback(async function (name: string, sketchData: SketchSave) {
        if (rmInstance.connected) {
            await remoteFileRoot.storeFile("application/json", getSketchRemotePath(name), JSON.stringify(sketchData));
        }
    }, []);

    const deleteSketch = useCallback(async function (name: string) {
        if (rmInstance.connected) {

            return await remoteFileRoot.remove(getSketchRemotePath(name));
        }
    }, []);

    const getSketchContent = useCallback(async (name: string): Promise<SketchSave | null> => {
        if (rmInstance.connected) {
            const r = await remoteFileRoot.getFile(getSketchRemotePath(name)) as any;
            if (r && r.contentType === "application/json" && r.data) {
                return JSON.parse(r.data) as SketchSave;
            }
        }
        return null;
    }, [])

    function connect(name: string) {
        rmInstance.connect(name)
    }

    function disconnect() {
        rmInstance.disconnect();
    }



    return {

        isConnected,
        sketchs: sketches,
        saveSketch,
        deleteSketch,
        getSketchContent,
        connect,
        savePlayerPref,
        syncPlayerPref,
        userAdress,
        disconnect,
        exportToZip
    }
}

export async function syncPlayerPref() {

    const r = await remoteFileRoot.getFile("settings.json") as any;
    if (r && r.contentType === "application/json" && r.data) {
        const pref = JSON.parse(r.data) as PlayerPrefExport;
        usePlayerPref.getState().loadJson(pref)
        toastInfo("Preference loaded from remote storage!");
    }
}

function savePlayerPref(useToast = false) {
    const playerPref = usePlayerPref.getState();
    const json = JSON.stringify(playerPref.getExportJson());
    console.log("saving");
    remoteFileRoot.storeFile("application/json", "settings.json", json);
    if (useToast) {
        toastInfo("Setting Stored in remote storage");
    }
    //
}

async function exportToZip() {
    const zip: JSZip = new JSZip();

    async function exploreFolder(path: string) {
        const files = await remoteFileRoot.getListing(path) as Record<string, any>;
        console.log(files);
        await Promise.all(Object.entries(files).map(async ([fileName, metadata]) => {
            const fullPath = path + fileName
            if (metadata && metadata["Content-Type"]) {
                const response = await remoteFileRoot.getFile(fullPath) as Record<string, any>;
                if (response && response.data) {
                    console.log(`adding file '${fullPath}'`)
                    zip.file(fullPath.slice(2), response.data)
                }

            } else {
                console.log(`adding folder '${fullPath}'`)
                return await exploreFolder(fullPath);
            }
        }))
    }
    await exploreFolder("./")

    return await zip.generateAsync({ type: "blob", compression: "DEFLATE" });


}


export function activateRecordPlayerAutosync() {
    const debounced = debounce((playerPref) => {
        if (playerPref.remoteStorageAutoSync) {
            savePlayerPref();
        }
    }, 5000)
    usePlayerPref.subscribe(debounced);
    const cb = () => {
        const playerPref = usePlayerPref.getState()
        if (playerPref.remoteStorageAutoSync) {
            syncPlayerPref();
        }
        rmInstance.removeEventListener("connected", cb);
    }
    if (rmInstance.connected) {
        cb();
    } else {
        rmInstance.addEventListener("connected", cb);
    }
}