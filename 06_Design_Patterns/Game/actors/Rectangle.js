import { AbstractActor } from "./AbstractActor.js";
import { GameStandings } from "./GameStandings.js";
export class Rectangle extends AbstractActor {
    constructor(movement, width, height) {
        super(movement);
        this.movement = movement;
        this.width = width;
        this.height = height;
        this.score = GameStandings.createInstance();
    }
    render(ctx) {
        ctx.fillStyle = "#aaaaaa";
        ctx.fillRect(this.movement.getX(), this.movement.getY(), this.width, this.height);
    }
    inform(event, data) {
        this.width += 5;
        this.height += 5;
        this.score.increaseScore(10);
    }
}
