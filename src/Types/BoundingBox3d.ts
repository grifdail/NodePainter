import { Vector3 } from "./vectorDataType";

export class BoundingBox3d {
    top: number = 0;
    right: number = 0;
    bottom: number = 0;
    left: number = 0;
    front: number = 0;
    back: number = 0;

    constructor(top: number = 0, right: number = 0, bottom: number = 0, left: number = 0, front: number = 0, back: number = 0) {
        this.top = top;
        this.right = right;
        this.bottom = bottom;
        this.left = left;
        this.front = front;
        this.back = back;
    }
    clone() {
        return new BoundingBox3d(this.top, this.right, this.bottom, this.left, this.front, this.back);
    }
    extendToPoint(p: Vector3) {
        return new BoundingBox3d(
            Math.min(this.top, p[1]),
            Math.max(this.right, p[0]),
            Math.max(this.bottom, p[1]),
            Math.min(this.left, p[0]),
            Math.min(this.left, p[2]),
            Math.max(this.left, p[2])
        );
    }

    extend(box: BoundingBox3d) {
        return new BoundingBox3d(
            Math.min(this.top, box.top),
            Math.max(this.right, box.right),
            Math.max(this.bottom, box.bottom),
            Math.min(this.left, box.left),
            Math.min(this.left, box.front),
            Math.max(this.left, box.back),
        );
    }
    grow(top: number = 0, right: number = 0, bottom: number = 0, left: number = 0, front: number = 0, back: number = 0) {
        return new BoundingBox3d(
            this.top - top,
            this.right + right,
            this.bottom + bottom,
            this.left - left,
            this.front - front,
            this.back + back,
        );
    }
    growAllSide(amount: number) {
        return this.grow(amount, amount, amount, amount, amount, amount);
    }
    width() {
        return this.right - this.left;
    }
    height() {
        return this.bottom - this.top;
    }
    depth() {
        return this.back - this.front;
    }
    center(): Vector3 {
        return [(this.left + this.right) / 2, (this.top + this.bottom) / 2, (this.front + this.back) / 2];
    }
    intersect(screenBox: BoundingBox3d): boolean {
        return !(
            this.right < screenBox.left || this.left > screenBox.right ||
            this.bottom < screenBox.top || this.top > screenBox.bottom ||
            this.front < screenBox.back || this.back > screenBox.front);
    }
    contain(x: number, y: number, z: number): boolean {
        return x > this.left && x < this.right && y > this.top && y < this.bottom && z > this.front && z < this.back;
    }
    scale(scale: number) {
        const w = this.width() * scale * 0.5;
        const h = this.height() * scale * 0.5;
        const d = this.height() * scale * 0.5;
        const [x, y, z] = this.center();
        return new BoundingBox3d(y - h, x + w, y + h, x - w, z - d, z + d);
    }
    static fromPoint(p: Vector3[]) {
        const x = p.map(p => p[0])
        const y = p.map(p => p[1])
        const z = p.map(p => p[2])
        return new BoundingBox3d(
            Math.min(...y),
            Math.max(...x),
            Math.max(...y),
            Math.min(...x),
            Math.min(...z),
            Math.min(...z),
        );
    }
}
