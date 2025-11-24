class Canvas {
    constructor (container, w, h){
        this.width = w;
        this.height = h;

        this.canvas = null;
        this.context = null;
        this.container = container;
    }

    init()
    {
        this.canvas = document.createElement('canvas');
        this.container.appendChild(this.canvas);

        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }

    getContext()
    {
        return this.context = this.canvas.getContext('2d');
    }
}
