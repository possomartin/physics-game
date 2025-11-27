/* Variables definitions */
const width = 800;
const ratio = 1920/1080;

const height = width / ratio;

const cavasContainer = document.getElementById('canvas-container');
const canvas = new Canvas(cavasContainer, width, height);

const gravity = 9.81;

const world = new World(width, height, gravity);

const playerSize = 10;
let playerOne;

const actions = new Map();

window.onload = () => {
    canvas.init();

    const ctx = canvas.getContext();

    playerOne = new Player(width / 2, height / 2, 2, playerSize, playerSize, ctx);    

    world.addObject('player', playerOne);
    gameLoop(ctx, width, height);

    actions.set('UP', false);
    actions.set('LEFT', false);
    actions.set('RIGHT', false);
}


const gameLoop = (ctx, w, h) => {
    setTimeout(() => {
        requestAnimationFrame(() => {
            draw(ctx, w, h);
            update();
            gameLoop(ctx, w, h);
        });
    }, 1000 / 60);
}

const update = () => {
    world.applyGravity();
    world.checkLimits();
    movement();
}

const draw = (ctx, w, h) => {
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, w, h);

    world.draw();
}

window.addEventListener('keyup', (evt) => {
    const keyPressed = evt.key.toLocaleLowerCase();

    if (keyPressed.includes('w'))
    {
        actions.set('UP', false);
    }
    else if (keyPressed.includes('d'))
    {
        actions.set('RIGHT', false);
    }
    else if (keyPressed.includes('a'))
    {
        actions.set('LEFT', false);
    }    
});

window.addEventListener('keypress', (evt) => {
    const keyPressed = evt.key.toLocaleLowerCase();

    if (keyPressed.includes('w'))
    {
        actions.set('UP', true);
    }
    else if (keyPressed.includes('d'))
    {
        actions.set('RIGHT', true);
    }
    else if (keyPressed.includes('a'))
    {
        actions.set('LEFT', true);
    }

});

window.addEventListener('mousedown', (evt) => {
    const mouseX = evt.offsetX;
    const mouseY = evt.offsetY;

    if (evt.button === 0)
    {
        playerOne.setPos(mouseX, mouseY);
    }
});


const movement = () => {
    for(const action of actions)
    {
        const [name, value] = action;        

        const posX = playerOne.posX;
        const movement = 5;

        if (value)
        {
            switch (name)
            {
                case 'UP': {
                    playerOne.jump();
                    break;
                }
                case 'DOWN': {
                    break;
                }
                case 'LEFT': {
                    const newPosX = posX - movement;
                    playerOne.setPos(newPosX, playerOne.posY);                    
                    break;
                }
                case 'RIGHT': {
                    const newPosX = posX + movement;
                    playerOne.setPos(newPosX, playerOne.posY);
                    break;
                }                        
                default: {        
                    break;
                }
            }
        }
    }
}
