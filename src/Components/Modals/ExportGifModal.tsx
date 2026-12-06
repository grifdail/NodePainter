import { useTree } from "../../Hooks/useTree";
import { TreeStore } from "../../Types/TreeStore";
import { Modal } from "../Modal";
import styled from "styled-components";
import { IconGif } from "@tabler/icons-react";
import { ButtonGroup } from "../StyledComponents/ButtonGroup";
import { useMemo, useState } from "react";
import { P5CanvasInstance, ReactP5Wrapper, Sketch, SketchProps } from "@p5-wrapper/react";
import { ExecutionContext, createExecutionContext } from "../../Utils/graph/execution/createExecutionContext";
import { CanvasExporter } from "./Exporters/CanvasExporter";
import { Button } from "../Generics/Button";
import { Fieldset } from "../StyledComponents/Fieldset";
import Rand from "rand-seed";
import { NumberInput } from "../Generics/Inputs/NumberInput";
import { BoolInput } from "../Generics/Inputs/BoolInput";
import { TextInput } from "../Generics/Inputs/TextInput";
import { download } from "../../Utils/ui/download";
import { DropdownInput } from "../Generics/Inputs/DropdownInput";
import { Exporters, ExporterType } from "./Exporters/Exporter";
import { toastSuccess } from "../../Hooks/useToast";
import { CustomSimulation } from "../../Nodes/Technical/Simulation/CustomSimulation";
import { START_NODE } from "../../Nodes/StartNode";
import { SketchData } from "../../Types/SketchData";

const MainDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  align-content: stretch;
  align-self: stretch;
  flex-grow: 1;
  gap: var(--padding-medium);

  & form {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    align-content: stretch;
    align-self: stretch;
    flex-grow: 1;
    gap: var(--padding-medium);
  }

  & progress {
    display: block;
    width: 100%;
    margin: 0px;
    height: 24px;
    border-radius: 15px;
    border: none;
    background: rgba(0, 0, 0, 0.2);
  }

  & .rendering {
    text-align: center;
    display: none;
    width: 400px;
    height: 400px;
  }
`;

type MySketchProps = SketchProps & {
    tree: TreeStore;
    onFinished: (blob: Blob) => void;
    onProgress: (rendering: number, processing: number) => void;
    frameCount: number;
    fixedFrameRate: number;
    renderer: ExporterType;
    preloadDuration: number;
    upscale: number
};

export const sketch: Sketch<MySketchProps> = (p5) => {
    let tree: TreeStore | null = null;
    let context: ExecutionContext = createExecutionContext(tree as unknown as SketchData, p5 as P5CanvasInstance);
    let ended = false;
    let renderer: CanvasExporter | null = null;
    let ownProps: MySketchProps | null = null;
    let rendererIsLoaded = false;

    p5.setup = () => { };

    p5.updateWithProps = (props: MySketchProps) => {
        if (tree !== props.tree || ended) {
            tree = props.tree;
            context = createExecutionContext(tree, p5 as P5CanvasInstance);
            ownProps = props;
            const start = tree.getNode(START_NODE);
            context.initializeSeed(start);

            if (renderer == null) {
                p5.pixelDensity(1);
                const width = start.settings.scalling === "relative" ? (start.settings.width || 400) * props.upscale : (start.settings.width || 400);
                const height = start.settings.scalling === "relative" ? (start.settings.height || 400) * props.upscale : (start.settings.height || 400);
                p5.createCanvas(width, height);
                const frameRate = Math.floor(1000 / ownProps.fixedFrameRate);
                renderer = Exporters[props.renderer]();
                renderer.init(width, height, frameRate, ownProps.onFinished, ownProps.onProgress).then(() => {
                    rendererIsLoaded = true;
                });

                ended = false;
            }
        }
    };

    let time = 0;
    let frameCount = 0;
    p5.draw = () => {
        if (!ownProps) {
            return;
        }
        const frameRate = Math.floor(1000 / ownProps.fixedFrameRate);
        const isPreload = time - ownProps.preloadDuration * 1000 < 0
        context.timeMs = time;
        context.time = time / 1000;
        context.deltaTimeMs = frameRate;
        context.deltaTime = frameRate / 1000;

        const progress = Math.max(0, frameCount / ownProps.frameCount);
        const shouldEnd = frameCount >= ownProps.frameCount
        if (shouldEnd) {
            if (!ended) {
                ended = true;
                renderer?.render();
            }

            return;
        }
        context.frameBlackboard = {};
        if (tree) {
            context.render();
        }
        const isLoading = !rendererIsLoaded && Object.values(context.blackboard).some((blackboardItem: any) => blackboardItem !== undefined && blackboardItem.isLoaded !== undefined && !blackboardItem.isLoaded)
        if (!isLoading && !ended) {
            time += frameRate;
            if (!isPreload) {
                frameCount++;
                renderer?.addFrame(p5.drawingContext);
            }
            ownProps.onProgress(progress, 0);
        }

    };
};

export function ExportGifModal({ close }: { close: () => void }) {
    const tree = useTree();
    const [duration, setDuration] = useState(tree.globalSettings.progress || 1);
    const hasPreload = Object.values(tree.nodes).some((node) => tree.getNodeTypeDefinition(node).executeAs === CustomSimulation.id);
    const [fixedFrameRate, setFixedFrameRate] = useState(32);
    const [preloadDuration, setPreloadDuration] = useState(hasPreload ? tree.globalSettings.progress || 0 : 0);
    const [renderState, setRenderState] = useState<"waiting" | "rendering" | "processing" | "done">("waiting");
    const [blob, setBlob] = useState<Blob | null>(null);
    const [progress, setProgress] = useState(0);
    const [usePreview, setUsePreview] = useState(false);
    const [removeLastFrame, setRemoveLastFrame] = useState(true);
    const [format, setFormat] = useState("mp4");
    const [upscale, setUpscale] = useState(1);
    const name = tree.getSketchName();
    const [filename, setFilename] = useState(`${name}-np-${Date.now()}`);
    const isWaiting = renderState === "waiting" || renderState === "done"
    const frameCount = useMemo(() => Math.floor(duration * fixedFrameRate) - (removeLastFrame ? 1 : 0), [duration, fixedFrameRate, removeLastFrame])

    const start = tree.getNode(START_NODE);

    const onProgress = (rendering: number, processing: number) => {
        setProgress((rendering * 0.5 + processing * 0.5) * 100);
        if (rendering >= 1 && renderState === "rendering") {
            setRenderState("processing");
        }
    };

    const filenameWithExt = `${filename}.${Exporters[format as ExporterType].extension}`;

    return (
        <Modal
            onClose={close}
            title="Export a gif"
            icon={IconGif}
            size="tiny"
            stretch>
            <MainDiv>
                <ButtonGroup align="stretch">
                    {renderState === "waiting" && (
                        <Button
                            label="Render"
                            onClick={() => setRenderState("rendering")}></Button>
                    )}
                    {renderState === "rendering" && (
                        <Button
                            label="Rendering"
                            disabled></Button>
                    )}
                    {renderState === "processing" && (
                        <Button
                            label="Processing"
                            disabled></Button>
                    )}
                    {renderState === "done" && (
                        <Button
                            label="Download"
                            onClick={() => download(blob as Blob, filenameWithExt)}></Button>
                    )}
                </ButtonGroup>

                <form onSubmit={(e) => e.preventDefault()} style={{ display: isWaiting ? "block" : "none" }}>
                    <Fieldset
                        label="Filename"
                        input={TextInput}
                        value={filename}
                        onChange={setFilename}
                    />
                    <Fieldset
                        label={`Duration, in second ${fixedFrameRate > 0 ? `(${frameCount} frames)` : ``}`}
                        input={NumberInput}
                        value={duration}
                        onChange={setDuration}></Fieldset>
                    <Fieldset
                        label="Remove last frame ?"
                        input={BoolInput}
                        value={removeLastFrame}
                        onChange={setRemoveLastFrame}
                        tooltip="Remove the last frame of the animation to make the loop perfect!"
                    />
                    <Fieldset
                        label="FrameRate"
                        input={NumberInput}
                        value={fixedFrameRate}
                        onChange={setFixedFrameRate}
                    />
                    <Fieldset
                        label="Preload"
                        input={NumberInput}
                        value={preloadDuration}
                        onChange={setPreloadDuration}
                    />
                    <Fieldset
                        label="Format ?"
                        input={DropdownInput}
                        value={format}
                        onChange={setFormat}
                        passtrough={{ options: Object.keys(Exporters) }}
                    />
                    {
                        start.settings.scalling === "relative" && <Fieldset
                            label="Upscale ?"
                            input={NumberInput}
                            value={upscale}
                            onChange={setUpscale}
                        />
                    }
                    <Fieldset
                        label="Use preview ?"
                        input={BoolInput}
                        value={usePreview}
                        onChange={setUsePreview}
                        tooltip="If this is true, you get to see what's exported but the export may be much slower"
                    />
                </form>

                <div className="rendering" style={{ display: usePreview && !isWaiting ? "block" : "none" }}>
                    {renderState === "rendering" && (
                        <ReactP5Wrapper
                            key={`${start.settings.width} / ${start.settings.height}`}
                            sketch={sketch}
                            tree={tree}
                            frameCount={frameCount}
                            fixedFrameRate={fixedFrameRate}
                            renderer={format}
                            preloadDuration={preloadDuration}
                            upscale={upscale}
                            onFinished={(blob: Blob) => {
                                setRenderState("waiting");
                                setProgress(100);
                                setBlob(blob);
                                download(blob as Blob, filenameWithExt);
                                toastSuccess("Rendering Complete !");
                            }}
                            onProgress={onProgress}
                        />
                    )}
                </div>
                <progress
                    value={progress}
                    max="100"
                />
            </MainDiv>
        </Modal>
    );
}
