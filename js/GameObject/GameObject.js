class GameObject {
    /**
     * @argument x int - position
     * @argument y int - position
     * @argument s float - speed
     * @argument w int - width
     * @argument h int - height
     * @argument ctx context - canvas context object
     */    
    constructor(x, y, s, w, h, ctx)
    {
        this.posX = x;
        this.posY = y;
        
        this.speed = s;

        this.width = w;
        this.height = h;

        this.context = ctx;
    }

    setPos(x, y)
    {
        this.posX = x;
        this.posY = y;
    }

    updatePos(x, y)
    {
        this.posX += x;
        this.posY += y;
    }

    draw()
    {
        this.context.fillStyle = 'white';
        this.context.fillRect(this.posX, this.posY, this.width, this.height);
    }
}
