class ViewPort {
    constructor(x1, y1, x2, y2, w, h)
    {
        this.startX = x1;
        this.startY = y1;

        this.endX = x2;
        this.endY = y2;
        
        this.width = w;
        this.height = h;
    }
    
    draw (ctx)
    {
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'yellow';
        ctx.strokeRect(this.width / 2, this.height, this.width, this.height);
    }
}
