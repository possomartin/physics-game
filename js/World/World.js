class World {
    constructor(w, h, g)
    {
        this.width = w;
        this.height = h;
        
        this.gravity = g;

        this.gameObjects = new Map();
    }

    addObject(key, object)
    {
        this.gameObjects.set(key, object);
    }

    getObject(key)
    {
        return this.gameObjects.get(key);
    }

    applyGravity()
    {
        for(const entries of this.gameObjects)
        {
            const [_, object] = entries;
            if (object.posY < this.height - object.height)
            {
                object.updatePos(0, this.gravity);
            }
        }
    }

    checkLimits()
    {
        for(const entries of this.gameObjects)
        {
            const [_, object] = entries;
            
            const posX = object.posX;
            const posY = object.posY;

            const offestY = this.height - object.height;
            const offsetX = this.width - object.width;

            if(posX >= this.width)
            {
                object.setPos(0, posY);
            }
            else if(posX < 0)
            {
                object.setPos(offsetX, posY);
            }
            
            else if(posY >= offestY)
            {
                object.setPos(posX, offestY);
            }
            else if(posY <= 0)
            {
                object.setPos(posX, offestY);
            }
        }
    }

    draw()
    {
        for(const entries of this.gameObjects)
        {
            const [_, object] = entries;
            object.draw();
        }
    }
}
