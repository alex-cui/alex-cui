const NUM_LEAVES = 30;
const FRAME_MS = 1000 / 60; // speeds below are per 60fps frame

const scene = document.createElement('div');
scene.className = 'leaf-scene';
scene.setAttribute('aria-hidden', 'true');
document.body.appendChild(scene);

let leaves = [];
let lastTime = null;

function createLeaf() {
    const leaf = {
        el: document.createElement('div'),
        x: Math.random() * scene.offsetWidth * 2,
        y: -10,
        z: Math.random() * 200,
        ySpeed: Math.random() + 7,
        axis: 'X',
        angle: 0,
        spin: Math.random() * 10,
        tilt: ''
    };

    // Leaves not spinning around X get a random fixed tilt for variety
    const axis = Math.random();
    if (axis <= 0.25) {
        leaf.axis = 'Z';
        leaf.tilt = ` rotateX(${Math.random() * 360 - 180}deg)`;
        leaf.spin = Math.random() * 3; // looks weird any faster around this axis
    } else if (axis <= 0.5) {
        leaf.axis = 'Y';
        leaf.tilt = ` rotateX(${Math.random() * 180 + 90}deg)`;
    }
    return leaf;
}

function render(time) {
    // Cap the step so leaves don't jump after the tab was in the background
    const step = lastTime === null ? 1 : Math.min((time - lastTime) / FRAME_MS, 4);
    const height = scene.offsetHeight;
    lastTime = time;

    leaves = leaves.filter((leaf) => {
        leaf.y += leaf.ySpeed * step;
        leaf.angle += leaf.spin * step;
        if (leaf.y > height) {
            leaf.el.remove();
            return false;
        }
        leaf.el.style.transform = `translate3d(${leaf.x}px, ${leaf.y}px, ${leaf.z}px) rotate${leaf.axis}(${leaf.angle}deg)${leaf.tilt}`;
        return true;
    });

    // Stop animating once every leaf has fallen
    if (leaves.length) {
        requestAnimationFrame(render);
    } else {
        lastTime = null;
    }
}

function dropLeaves() {
    const idle = leaves.length === 0;
    const added = Array.from({ length: NUM_LEAVES }, createLeaf);
    leaves.push(...added);
    scene.append(...added.map((leaf) => leaf.el));
    if (idle) requestAnimationFrame(render);
}

document.getElementById('me-pic').addEventListener('click', dropLeaves);
dropLeaves();
