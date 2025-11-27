class Player extends GameObject {
    constructor(x, y, s, w, h, ctx)
    {
        super(x, y, s, w, h, ctx);
    }

    jump()
    {
        this.posY -= (6 * 9.81);
    }
}
