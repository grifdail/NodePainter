import { Vector2 } from "./vectorDataType";

export class BoundingBox {
    top: number = 0;
    right: number = 0;
    bottom: number = 0;
    left: number = 0;

    constructor(top: number = 0, right: number = 0, bottom: number = 0, left: number = 0) {
        this.top = top;
        this.right = right;
        this.bottom = bottom;
        this.left = left;
    }
    clone() {
        return new BoundingBox(this.top, this.right, this.bottom, this.left);
    }
    extendToPoint(p: Vector2) {
        return new BoundingBox(
            Math.min(this.top, p[1]),
            Math.max(this.right, p[0]),
            Math.max(this.bottom, p[1]),
            Math.min(this.left, p[0])
        );
    }

    extend(box: BoundingBox) {
        return new BoundingBox(
            Math.min(this.top, box.top),
            Math.max(this.right, box.right),
            Math.max(this.bottom, box.bottom),
            Math.min(this.left, box.left)
        );
    }
    grow(top: number = 0, right: number = 0, bottom: number = 0, left: number = 0) {
        return new BoundingBox(this.top - top, this.right + right, this.bottom + bottom, this.left - left);
    }
    growAllSide(amount: number) {
        return this.grow(amount, amount, amount, amount);
    }
    width() {
        return this.right - this.left;
    }
    height() {
        return this.bottom - this.top;
    }
    center(): [number, number] {
        return [(this.left + this.right) / 2, (this.top + this.bottom) / 2];
    }
    intersect(screenBox: BoundingBox): boolean {
        return !(this.right < screenBox.left || this.left > screenBox.right || this.bottom < screenBox.top || this.top > screenBox.bottom);
    }
    contain(x: number, y: number): unknown {
        return x > this.left && x < this.right && y > this.top && y < this.bottom;
    }
    scale(scale: number) {
        const w = this.width() * scale * 0.5;
        const h = this.height() * scale * 0.5;
        const [x, y] = this.center();
        return new BoundingBox(y - h, x + w, y + h, x - w);
    }
    static fromPoint(p: Vector2[]) {
        const x = p.map(p => p[0])
        const y = p.map(p => p[1])
        return new BoundingBox(
            Math.min(...y),
            Math.max(...x),
            Math.max(...y),
            Math.min(...x)
        );
    }
}
