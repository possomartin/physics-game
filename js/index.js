/* Variables definitions */
const cellWidth = 9;
const cellHeight = 10;

const width = 800;
const ratio = 1920/1080;

const height = width / ratio;

/* Rows and columns */
const rows = Math.floor(height / cellHeight);
const columns = Math.floor(width / cellWidth);

console.log('Columns: ', columns);
console.log('Rows: ', rows);

const cavasContainer = document.getElementById('canvas-container');
const canvas = new Canvas(cavasContainer, width, height);

const gravity = 9.81;

const world = new World(width, height, gravity);
const camera = new ViewPort(0, 0, cellWidth, cellHeight, width / 2, height / 2);

const playerSize = 10;

let moveBg = 0;
let playerOne;
let isJumping = false;

const actions = new Map();

window.onload = () => {
    canvas.init();

    const ctx = canvas.getContext();

    playerOne = new Player(width / 2, height / 2, 2, cellWidth, cellHeight, ctx);    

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

    for (let i = 0; i <= rows; i++)
    {
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.strokeStyle = 'green';
        ctx.moveTo(width, i * cellHeight);
        ctx.lineTo(0, i * cellHeight);
        ctx.stroke();

    }
    for (let j = 0; j <= columns; j++)
    {
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.strokeStyle = 'green';        
        ctx.moveTo(j * cellWidth + moveBg, 0);
        ctx.lineTo(j * cellWidth + moveBg, height);
        ctx.stroke();
    }

    camera.draw(ctx);
    // moveBg++;
    world.draw();
}

window.addEventListener('keyup', (evt) => {
    const keyPressed = evt.key.toLocaleLowerCase();

    if (keyPressed.includes('w'))
    {
        isJumping = false;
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
        const movement = 1;

        if (value)
        {
            switch (name)
            {
                case 'UP': {
                    if (!isJumping)
                    {
                        playerOne.jump();
                        isJumping = true;
                    }
                    break;
                }
                case 'DOWN': {
                    break;
                }
                case 'LEFT': {
                    const newPosX = posX - (movement * cellWidth);
                    playerOne.setPos(newPosX, playerOne.posY);                    
                    break;
                }
                case 'RIGHT': {
                    const newPosX = posX + (movement * cellWidth);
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
