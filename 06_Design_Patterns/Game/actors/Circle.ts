import { Actor } from "./Actor.js";
import { MoveStrategy } from "./../movements/MoveStrategy.js";
import { AbstractActor } from "./AbstractActor.js";
import { Observer } from "./../observer/Observer.js";
import { GameStandings } from "./GameStandings.js";

export class Circle extends AbstractActor implements Observer {
    private radius: number = 10;
    private color: string = "#aaaaaa";

    constructor(
        protected movement: MoveStrategy,
        radius?: number,
        private score?: GameStandings,
    ) {
        super(movement);
        if (radius !== undefined) {
            this.radius = radius;
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(
            this.movement.getX(),
            this.movement.getY(),
            this.radius,
            0,
            Math.PI * 2,
        );
        ctx.fill();
    }

    inform(event: string, data?: any): void {
        console.log("I am a circle " + event + "data " + data);
        if (event === "click") {
            {
                this.color = this.color === "#aaaaaa" ? "#ff0000" : "#aaaaaa";
            }
        }
    }

    update(deltaTime: number): void {
        super.update(deltaTime);
       // if (this.movement.getX() > 400) {
           // this.score?.increaseScore(1);
       // }
    }
}
