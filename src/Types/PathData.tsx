
import { lerp } from "../Utils/math/lerp";
import { Vector2 } from "./vectorDataType";
import p5 from "p5";

export type PathData = number[];

export type BezierPathData = number[]; // Point X, Point Y, CP delta X, CP delta Y

export function interpolatePath(path: PathData, pos: number): Vector2 {
    if (path.length < 3) {
        return [0, 0];
    }
    if (path.length < 6) {
        return [path[0], path[1]];
    }
    const t = (pos % 1) * path[path.length - 1];
    for (let i = 3; i < path.length; i += 3) {
        const nextPointX = path[i + 0];
        const nextPointY = path[i + 1];
        const nextPointT = path[i + 2];
        if (t < nextPointT) {
            const pastPointX = path[i - 3];
            const pastPointY = path[i - 2];
            const pastPointT = path[i - 1];
            const dt = 1 - (nextPointT - t) / (nextPointT - pastPointT);
            return [lerp(pastPointX, nextPointX, dt), lerp(pastPointY, nextPointY, dt)];
        }
    }
    return [path[path.length - 3], path[path.length - 2]];
}

export function interpolateBezierPath(path: BezierPathData, pos: number): Vector2 {
    if (path.length < 4) {
        return [0, 0];
    }
    if (path.length < 8) {
        return [path[0], path[1]];
    }
    if (pos >= 1) {
        return [path[path.length - 4], path[path.length - 3]];
    }
    pos = pos % 1;
    const stopCount = Math.floor(path.length / 4) - 1;
    const tPrev = Math.floor(pos * stopCount);
    const dt = (pos * stopCount) % 1;
    return [p5.prototype.bezierPoint(
        path[tPrev * 4 + 0],
        path[tPrev * 4 + 0] + path[tPrev * 4 + 2],
        path[tPrev * 4 + 4] - path[tPrev * 4 + 6],
        path[tPrev * 4 + 4], dt),
    p5.prototype.bezierPoint(path[tPrev * 4 + 1], path[tPrev * 4 + 1] + path[tPrev * 4 + 3], path[tPrev * 4 + 5] - path[tPrev * 4 + 7], path[tPrev * 4 + 5], dt)];
}

export function interpolateBezierPathDir(path: BezierPathData, pos: number): Vector2 {
    if (path.length < 4) {
        return [0, 0];
    }
    if (path.length < 8) {
        return [path[2], path[3]];
    }
    pos = pos % 1;
    const stopCount = Math.floor(path.length / 4) - 1;
    const tPrev = Math.floor(pos * stopCount);
    const dt = (pos * stopCount) % 1;
    return [p5.prototype.bezierTangent(path[tPrev * 4 + 0], path[tPrev * 4 + 0] + path[tPrev * 4 + 2], path[tPrev * 4 + 4] - path[tPrev * 4 + 6], path[tPrev * 4 + 4], dt), p5.prototype.bezierTangent(path[tPrev * 4 + 1], path[tPrev * 4 + 1] + path[tPrev * 4 + 3], path[tPrev * 4 + 5] - path[tPrev * 4 + 7], path[tPrev * 4 + 5], dt)];
}


//Spline is [p1, cp1, cp2, p2, ...]
export function interpolateSpline(path: Vector2[], pos: number): Vector2 {
    if (path.length < 1) {
        return [0, 0];
    }
    if (path.length < 4) {
        return path[0];
    }

    if (pos >= 1) {
        return path[path.length - 1];
    }
    pos = pos % 1;
    const stopCount = Math.floor(path.length / 4);
    const tPrev = Math.floor(pos * stopCount);
    const dt = (pos * stopCount) % 1;
    return [
        p5.prototype.bezierPoint(
            path[tPrev * 4 + 0][0],
            path[tPrev * 4 + 1][0],
            path[tPrev * 4 + 2][0],
            path[tPrev * 4 + 3][0], dt),
        p5.prototype.bezierPoint(
            path[tPrev * 4 + 0][1],
            path[tPrev * 4 + 1][1],
            path[tPrev * 4 + 2][1],
            path[tPrev * 4 + 3][1], dt)
    ];
}

export function interpolateSplineDir(path: Vector2[], pos: number): Vector2 {
    if (path.length < 1) {
        return [0, 0];
    }
    if (path.length < 4) {
        return path[0];
    }

    if (pos >= 1) {
        return path[path.length - 1];
    }
    pos = pos % 1;
    const stopCount = Math.floor(path.length / 4) - 1;
    const tPrev = Math.floor(pos * stopCount);
    const dt = (pos * stopCount) % 1;
    return [
        p5.prototype.bezierTangent(
            path[tPrev * 4 + 0][0],
            path[tPrev * 4 + 1][0],
            path[tPrev * 4 + 2][0],
            path[tPrev * 4 + 3][0], dt),
        p5.prototype.bezierTangent(
            path[tPrev * 4 + 0][1],
            path[tPrev * 4 + 1][1],
            path[tPrev * 4 + 2][1],
            path[tPrev * 4 + 3][1], dt)
    ];
}


export function interpolateArray<T>(operator: (a: T, b: T, t: number) => T, path: T[], pos: number, defaultValue: T) {
    if (path.length < 1) {
        return defaultValue;
    }
    if (path.length === 1) {
        return path[0];
    }


    pos = pos % 1;
    const stopCount = Math.floor(path.length - 1);
    const tPrev = Math.floor(pos * stopCount);
    const dt = (pos * stopCount) % 1;
    return operator(path[tPrev], path[tPrev + 1], dt);
    ;
}