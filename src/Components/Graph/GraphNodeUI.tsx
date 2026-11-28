import { animated, SpringValue, useSpring } from "@react-spring/web";
import "@szhsin/react-menu/dist/index.css";
import "@szhsin/react-menu/dist/transitions/slide.css";
import { useGesture } from "@use-gesture/react";
import { memo, MouseEvent, useState } from "react";
import styled from "styled-components";
import { useTree } from "../../Hooks/useTree";
import { NodeData } from "../../Types/NodeData";
import { PortRole } from "../../Types/PortRole";
import { PortType } from "../../Types/PortType";
import { idToNodeName } from "../../Utils/ui/idToNodeName";
import { GetNodeHeight } from "./GetNodeHeight";
import { InputPortView } from "./InputPortView";
import { NodeMenu } from "./NodeMenu";
import { NODE_HEADER_HEIGHT, NODE_WIDTH, PORT_HEIGHT_WITH_SPACING } from "./NodeVisualConst";
import { OutputPortView } from "./OutputPortView";
import { getSettingHeight, SettingControl } from "./SettingControl";
import { TypeSelectorUI } from "./TypeSelectorUI";
import def from "ajv/dist/vocabularies/applicator/additionalItems";
import { isPortVisible } from "../../Utils/graph/view/isPortVisible";

const AnimatedG = animated(styled.g`
  color: var(--color-text);

  & > g > rect.main {
    //box-shadow: 0px 0px 10px #ffffff;
    touch-action: none;
    fill: var(--color-background-card);
    stroke: var(--color-border);
    stroke-width: var(--border-size);
    filter: drop-shadow(var(--card-shadow));
  }
`);

export type PortNodeCallback = (node: string, port: string, location: PortRole, type: PortType) => void;

export type GraphNodeProps = {
    node: NodeData;
    index: number;
    xy: SpringValue<number[]>;
    isSelected: boolean;
    onMove: (nodeId: number, x: number, y: number, definitive: boolean, linear: boolean) => void;
    onTap: (node: NodeData, e: MouseEvent<SVGRectElement>) => void;
    onClickPort: PortNodeCallback;
};

export const GraphNodeUI = memo(function GraphNode({ node, onClickPort, xy, onMove, isSelected, onTap, index }: GraphNodeProps) {
    const getNodeTypeDefinition = useTree((state) => state.getNodeTypeDefinition);
    const globalSettings = useTree((state) => state.globalSettings);
    const inputPortToDisplay = Object.fromEntries(Object.entries(node.dataInputs).filter(([, p]) => isPortVisible(p)))
    const outputPortToDisplay = Object.fromEntries(Object.entries(node.dataOutputs).filter(([, p]) => isPortVisible(p)))
    const inputCount = Object.keys(inputPortToDisplay).length;
    const outputCount = Object.keys(outputPortToDisplay).length;
    const definition = getNodeTypeDefinition(node);
    const [dragged, setDragged] = useState(false);
    const bind = useGesture(
        {
            onDrag: ({ movement: [mx, my], tap, elapsedTime, cancel, shiftKey }) => {
                if (!tap) {
                    onMove(index, mx, my, false, shiftKey);
                    if (!dragged) {
                        setDragged(true);
                    }
                }
            },
            onDragEnd: ({ movement: [mx, my], shiftKey }) => {
                onMove(index, mx, my, true, shiftKey);
                setDragged(false);
            },
        },
        { drag: { filterTaps: true } }
    );

    var setNodeInputValue = useTree((state) => state.setNodeInputValue);
    var setNodeSetting = useTree((state) => state.setNodeSetting);
    var setGlobvalSetting = useTree((state) => state.setGlobalSetting);

    var Icon = definition.icon;

    const portHeight = NODE_HEADER_HEIGHT + PORT_HEIGHT_WITH_SPACING * (inputCount + outputCount);
    let settingOffset = portHeight;

    const settingsValue = definition.settings.reduce((old, item, i) => {
        const isGlobal = item.globalKey !== undefined || node.overrideGlobalSetting?.[item.id];
        const globalKey = (item.globalKey || node.overrideGlobalSetting?.[item.id]) as string;
        const value = isGlobal ?
            (globalSettings[globalKey] === undefined && "defaultValue" in item ? item.defaultValue : globalSettings[globalKey]) :
            node.settings[item.id];

        return { ...old, [item.id]: value };
    }, {})


    const styles = useSpring({
        from: {
            opacity: 0,
            transform: `translate(0, 0)`,
            zIndex: 1,
            filter: `drop-shadow(0 0px 0px rgba(73, 73, 73, 0.5))`,
        },
        to: {
            opacity: 1,
            transform: `translate(0px, ${dragged ? -10 : 0}px)`,
            zIndex: dragged ? -10 : 1,
            filter: dragged ? `drop-shadow(0 10px 10px rgba(59, 59, 59, 0.5))` : `drop-shadow(0 0px 0px rgba(57, 57, 57, 0.5))`,
        },
    });
    const height = GetNodeHeight(node, definition, settingsValue);

    return (
        <AnimatedG
            transform={xy.to((x, y) => `translate(${x}, ${y}) scale(1)`)}
            className={isSelected ? `selected` : ""}
            onContextMenu={(e) => e.stopPropagation()}>
            <animated.g style={styles}>
                {isSelected && (
                    <rect
                        style={{}}
                        x="-10"
                        y="-10"
                        width={NODE_WIDTH + 20}
                        height={height + 20}
                        fill="transparent"
                        strokeDasharray="4 10"
                        strokeWidth={5}
                        stroke="var(--color-border)"></rect>
                )}
                {definition.availableTypes && (
                    <TypeSelectorUI
                        node={node}
                        def={definition}
                    />
                )}

                <rect
                    className="main"
                    width={NODE_WIDTH}
                    height={height}
                    style={{}}
                    rx="5"
                    {...bind()}
                    onClick={(e) => onTap(node, e)}></rect>
                {Icon && (
                    <Icon
                        x="20"
                        y="18"
                        {...bind()}
                        style={{
                            touchAction: "none",
                        }}
                    />
                )}
                <text
                    x={!Icon ? 20 : 50}
                    y="35"
                    fill="currentColor"
                    fontSize="18"
                    //stroke="currentColor"
                    {...bind()}
                    style={{
                        touchAction: "none",
                        pointerEvents: "none",
                    }}>
                    {node.label || definition.label || idToNodeName(definition.id)}
                </text>

                {!definition.IsUnique && (
                    <NodeMenu
                        node={node}
                        def={definition}
                    />
                )}
                {Object.entries(inputPortToDisplay).map(([key, item], i) => {
                    return (
                        <InputPortView
                            y={NODE_HEADER_HEIGHT + PORT_HEIGHT_WITH_SPACING * (i + outputCount)}
                            key={key}
                            portData={item}
                            onClick={() => onClickPort(node.id, key, "input", item.type)}
                            onValueChange={(v) => setNodeInputValue(node.id, key, v)}
                            nodeId={node.id}></InputPortView>
                    );
                })}
                {Object.values(outputPortToDisplay).map((item, i) => {
                    return (
                        <OutputPortView
                            x={NODE_WIDTH}
                            y={NODE_HEADER_HEIGHT + PORT_HEIGHT_WITH_SPACING * i}
                            key={item.id}
                            id={item.id}
                            label={item.label || item.id}
                            type={item.type}
                            onClick={() => onClickPort(node.id, item.id, "output", item.type)}
                            nodeId={node.id}></OutputPortView>
                    );
                })}
                {definition.settings.map((item, i) => {
                    const isGlobal = item.globalKey !== undefined || node.overrideGlobalSetting?.[item.id];
                    const globalKey = (item.globalKey || node.overrideGlobalSetting?.[item.id]) as string;
                    const value = isGlobal ?
                        (globalSettings[globalKey] === undefined && "defaultValue" in item ? item.defaultValue : globalSettings[globalKey]) :
                        node.settings[item.id];
                    const changeMethod = isGlobal ? (value: any) => setGlobvalSetting(globalKey, value) : (value: any) => setNodeSetting(node.id, item.id, value);
                    var n = (
                        <SettingControl
                            y={settingOffset}
                            value={value}
                            onChange={changeMethod}
                            def={item}
                            key={i}
                            nodeData={node}
                        />
                    );
                    settingOffset += getSettingHeight(node.settings[item.id], item, node);
                    return n;
                })}
            </animated.g>
        </AnimatedG>
    );
});

