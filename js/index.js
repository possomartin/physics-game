/* Variables definitions */
const width = 800;
const ratio = 1920/1080;

const height = width / ratio;

const cavasContainer = document.getElementById('canvas-container');
const canvas = new Canvas(cavasContainer, width, height);


window.onload = () => {
    canvas.init();

    const ctx = canvas.getContext();

    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, width, height);
}


