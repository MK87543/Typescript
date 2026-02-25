import { AbstractActor } from "./AbstractActor.js";
import { MoveStrategy } from "../movements/MoveStrategy.js";

export class Homer extends AbstractActor {
    constructor(protected movement: MoveStrategy) {
        super(movement);
    }

    render(ctx: CanvasRenderingContext2D): void {
        const x = this.movement.getX();
        const y = this.movement.getY();

        // Head (yellow)
        ctx.fillStyle = "#FFD90F";
        ctx.beginPath();
        ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.fill();

        // Eyes (white)
        ctx.fillStyle = "white";
        // Left eye
        ctx.beginPath();
        ctx.arc(x - 7, y - 5, 6, 0, Math.PI * 2);
        ctx.fill();
        // Right eye
        ctx.beginPath();
        ctx.arc(x + 7, y - 5, 6, 0, Math.PI * 2);
        ctx.fill();

        // Pupils (black)
        ctx.fillStyle = "black";
        // Left pupil
        ctx.beginPath();
        ctx.arc(x - 7, y - 5, 2, 0, Math.PI * 2);
        ctx.fill();
        // Right pupil
        ctx.beginPath();
        ctx.arc(x + 7, y - 5, 2, 0, Math.PI * 2);
        ctx.fill();

        // Mouth (simple smile)
        ctx.strokeStyle = "black";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y + 5, 8, 0, Math.PI, false);
        ctx.stroke();

        // Hair (two strands on top)
        ctx.strokeStyle = "#FFD90F";
        ctx.lineWidth = 2;
        // Left hair
        ctx.beginPath();
        ctx.moveTo(x - 5, y - 18);
        ctx.lineTo(x - 8, y - 24);
        ctx.stroke();
        // Right hair
        ctx.beginPath();
        ctx.moveTo(x + 5, y - 18);
        ctx.lineTo(x + 8, y - 24);
        ctx.stroke();
    }
}
