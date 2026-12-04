import { useState } from "react";
import { useRemoteStorage } from "../../../Hooks/useRemoteStorage";
import { Button } from "../../Generics/Button";
import { TextInput } from "../../Generics/Inputs/TextInput";
import { ButtonGroup } from "../../StyledComponents/ButtonGroup";
import { TextInputAndButton } from "./ImportPaletteField";
import { IconDownload, IconLogin, IconLogout, IconRefresh, IconUpload, IconZip } from "@tabler/icons-react";
import { download } from "../../../Utils/ui/download";
import { usePlayerPref } from "../../../Hooks/usePlayerPref";

function RemoteStorageConnected({ userAdress, disconnect, savePref, loadPref, exportToZip }: {
    userAdress: string;
    disconnect: () => void
    savePref: (useToast: boolean) => void
    loadPref: () => void,
    exportToZip: () => Promise<Blob>
}) {
    const autoSync = usePlayerPref(p => p.remoteStorageAutoSync);
    const toggleRemoteStorageAutoSync = usePlayerPref(p => p.toggleRemoteStorageAutoSync);

    async function downloadZip() {
        const blob = await exportToZip()
        download(blob, `nodepainter_${userAdress}.zip`)
    }
    return <div>
        <p>Connected to remoteStorage as {userAdress} .</p>
        <p>Autosync is <code>{autoSync ? "Active" : "Disabled"}</code>.</p>
        <ButtonGroup vertical>
            <Button
                label="Disconnect"
                icon={IconLogout}
                onClick={disconnect}></Button>
            <Button
                label={autoSync ? "Disable AutoSync" : "Enable AutoSync"}
                icon={IconRefresh}
                onClick={() => toggleRemoteStorageAutoSync()}></Button>

            <Button
                label="Load your settings"
                icon={IconDownload}
                onClick={loadPref}></Button>
            <Button
                label="Save your settings"
                icon={IconUpload}
                onClick={() => savePref(true)}></Button>
            <Button
                label="Export your data as zip"
                icon={IconZip}
                onClick={() => downloadZip()}></Button>
        </ButtonGroup>
    </div>;
}

function RemoteStorageDisconected({ connect }: {
    connect: (userAdress: string) => void
}) {
    const [userAdress, setUserAdress] = useState("user@server")
    return <TextInputAndButton>
        <TextInput

            value={userAdress}
            onChange={(e) => setUserAdress(e)} />
        <ButtonGroup>
            <Button
                icon={IconLogin}
                label="Connect"
                onClick={() => connect(userAdress)}></Button>

        </ButtonGroup>
    </TextInputAndButton>
}


export const RemoteStorageSettingEditor = () => {
    const { isConnected, connect, userAdress, disconnect, syncPlayerPref, savePlayerPref, exportToZip } = useRemoteStorage()
    const content = isConnected ? <RemoteStorageConnected userAdress={userAdress} disconnect={disconnect} savePref={savePlayerPref} loadPref={syncPlayerPref} exportToZip={exportToZip} /> : <RemoteStorageDisconected connect={connect}></RemoteStorageDisconected>

    return (
        <div>
            <p>Node painter data are all stored localy, in your browser or in file you download manualy (via `save to json`).
                We do not store (or have access to) any of your data and we're not gonna take that responsability, ever.
            </p>
            <p>
                However, if you still want the benefit of cloud synchronisation, you can provide your own cloud storage via the <a href="https://remotestorage.io/">remoteStorage protocol</a>.
            </p>
            {
                content
            }
        </div>
    );
};
