export class Tree {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size;
    }
    render(ctx) {
        // Draw trunk
        ctx.fillStyle = "#8B4513";
        ctx.fillRect(this.x - this.size * 0.1, this.y + this.size * 0.3, this.size * 0.2, this.size * 0.7);
        // Draw foliage (crown)
        ctx.fillStyle = "#228B22";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
    }
    update(deltaTime) {
        // Trees don't move by default
    }
    inform(event, data) {
        this.size -= 10;
    }
}
