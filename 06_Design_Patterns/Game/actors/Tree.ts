import { Actor } from "./Actor.js";
import { Observer } from "./../observer/Observer.js";

export class Tree implements Actor, Observer {
    private x: number;
    private y: number;
    private size: number;

    constructor(x: number, y: number, size: number) {
        this.x = x;
        this.y = y;
        this.size = size;
    }

    render(ctx: CanvasRenderingContext2D): void {
        // Draw trunk
        ctx.fillStyle = "#8B4513";
        ctx.fillRect(
            this.x - this.size * 0.1,
            this.y + this.size * 0.3,
            this.size * 0.2,
            this.size * 0.7,
        );

        // Draw foliage (crown)
        ctx.fillStyle = "#228B22";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
    }

    update(deltaTime: number): void {
        // Trees don't move by default
    }

    inform(event: string, data?: any): void {
        this.size -= 10;
    }
}
