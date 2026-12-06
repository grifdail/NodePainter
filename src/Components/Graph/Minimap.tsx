import { IconMap } from "@tabler/icons-react";
import { useDebounce, useToggle, useWindowSize } from "@uidotdev/usehooks";
import { memo, MouseEvent, useCallback, useMemo } from "react";
import styled from "styled-components";
import { useTree } from "../../Hooks/useTree";
import { useViewbox } from "../../Hooks/useViewbox";
import { BoundingBox } from "../../Types/BoundingBox";
import { NodeData } from "../../Types/NodeData";
import { PortTypeDefinitions } from "../../Types/PortTypeDefinitions";
import { lerp } from "../../Utils/math/lerp";

const MinimapDiv = styled.div`
  display: block;
  position: absolute;
  top: 150px;
  right: 0px;
  width: 200px;
  aspect-ratio: 1;
  pointer-events: auto;
  background-color: var(--color-background-card);
  padding: var(--padding-small);
  border-radius: 10px;
  transition: transform 0.5s ease;

  @media (max-width: 840px) {
    width: 150px;
  }

  &.closed {
    transform: translateX(100%);
  }

  & button {
    position: absolute;
    top: 25px;
    left: 0%;
    transform: translateX(-100%);
    border: none;
    padding: var(--padding-small);
    border-radius: var(--padding-small) 0 0 var(--padding-small);
    cursor: pointer;
    background-color: var(--color-background-card);

    &:hover {
      background-color: var(--color-background-button);
    }
  }

  & .background {
    fill: none;
    stroke: none;
  }

  & .node {
    stroke: black;
  }

  & .viewbox {
    fill: rgba(0, 0, 0, 0.3);
    color: var(--color-selected);
  }
`;

export const Minimap = memo(() => {
    const [isOpen, toggle] = useToggle(false);
    const onCLick = useCallback(() => toggle(), [toggle]);
    return (
        <MinimapDiv className={isOpen ? "open" : "closed"}>
            <button onClick={onCLick}>
                <IconMap></IconMap>
            </button>
            <MinimapContent />
        </MinimapDiv>
    );
});

export const MinimapContent = memo(() => {
    const [nodes, editedGraph] = useTree((state) => [state.nodes, state.editedGraph]);
    const debouncedNodes = useDebounce(nodes, 3000);
    const nodesOnThisGraph = useMemo(() => Object.values(debouncedNodes).filter((node) => node.graph === editedGraph), [editedGraph, debouncedNodes]);

    const [viewboxX, viewboxY, viewBoxScale, set] = useViewbox((state) => [state.x, state.y, state.scale, state.set]);
    const { width: screenX, height: screenY } = useWindowSize();
    const nodesBB = useMemo(() => nodesOnThisGraph.map((node) => [buildApproximateBoundingBox(node), Object.values(node.dataOutputs)[0]?.type || "drawing2d", node.id] as const), [nodesOnThisGraph]);
    const boundingBox = useMemo(() => makeSquare(nodesBB.reduce((oldbb, [node, type]) => oldbb.extend(node), nodesBB[0][0]).growAllSide(100)), [nodesBB]);
    const onClick = useCallback(
        (e: MouseEvent<SVGElement>) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - rect.x) / rect.width;
            const y = (e.clientY - rect.y) / rect.height;
            const nx = lerp(boundingBox.left, boundingBox.right, x);
            const ny = lerp(boundingBox.top, boundingBox.bottom, y);
            set(nx - (screenX || 100) * viewBoxScale * 0.5, ny - (screenY || 100) * viewBoxScale * 0.5, viewBoxScale);
        },
        [boundingBox.left, boundingBox.right, boundingBox.top, boundingBox.bottom, set, screenX, viewBoxScale, screenY]
    );

    const boxes = useMemo(
        () =>
            nodesBB.map(([bb, type, id]) => (
                <rect
                    key={id}
                    className="node"
                    x={bb.left}
                    y={bb.top}
                    width={bb.width()}
                    height={bb.height()}
                    fill={PortTypeDefinitions[type].color}
                />
            )),
        [nodesBB]
    )
    if (nodesOnThisGraph.length === 0) {
        return <></>;
    }
    return (
        <svg
            viewBox={`${boundingBox.left} ${boundingBox.top} ${boundingBox.width()} ${boundingBox.height()}`}
            onClick={onClick}>
            <rect
                className="background"
                x={boundingBox.left}
                y={boundingBox.top}
                width={boundingBox.width()}
                height={boundingBox.height()}
                fill="rgba(0,0,255,0.1)"
            />
            {boxes}
            <rect
                className="viewbox"
                x={viewboxX}
                y={viewboxY}
                width={(screenX || 100) * viewBoxScale}
                height={(screenY || 100) * viewBoxScale}
                stroke="green"
                strokeWidth={boundingBox.width() / 500}
            />
        </svg>
    );
});

const buildApproximateBoundingBox = (node: NodeData) => new BoundingBox(node.positionY, node.positionX + 300, node.positionY + 300, node.positionX);

const makeSquare = function (box: BoundingBox) {
    const width = box.width();
    const height = box.height();
    const [cx, cy] = box.center();
    if (height > width) {
        return new BoundingBox(box.top, cx + height * 0.5, box.bottom, cx - height * 0.5);
    } else {
        return new BoundingBox(cy - width * 0.5, box.right, cy + width * 0.5, box.left);
    }
};
