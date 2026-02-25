import { AbstractActor } from "./AbstractActor.js";
export class Circle extends AbstractActor {
    constructor(movement, radius, score) {
        super(movement);
        this.movement = movement;
        this.score = score;
        this.radius = 10;
        this.color = "#aaaaaa";
        if (radius !== undefined) {
            this.radius = radius;
        }
    }
    render(ctx) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.movement.getX(), this.movement.getY(), this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
    inform(event, data) {
        console.log("I am a circle " + event + "data " + data);
        if (event === "click") {
            {
                this.color = this.color === "#aaaaaa" ? "#ff0000" : "#aaaaaa";
            }
        }
    }
    update(deltaTime) {
        super.update(deltaTime);
        // if (this.movement.getX() > 400) {
        // this.score?.increaseScore(1);
        // }
    }
}
