import { rotate, scalar_mul, translate_origin } from "./utils.js";

let cube = [
  [-1, -1, 3],
  [1, -1, 3],
  [1, 1, 3],
  [-1, 1, 3],
  [-1, -1, 1],
  [1, -1, 1],
  [1, 1, 1],
  [-1, 1, 1],
].map((point) => scalar_mul(point, 100));

const lineDraw = [
  [1, 2, 3, 0],
  [5, 6, 7, 4],
  [3, 7, 4, 0],
  [2, 6, 5, 1],
  [1, 5, 4, 0],
  [3, 7, 6, 2],
];

const canvas = /** @type {HTMLCanvasElement} */ (
  document.getElementById("canvas")
);

const C_HEIGHT = canvas.height;
const C_WIDTH = canvas.width;
const ctx = canvas.getContext("2d");

export function draw() {
  setInterval(() => {
    ctx.clearRect(0, 0, C_WIDTH, C_HEIGHT);
    animate_cube();
    draw_dot(screen([0, 0, 0]));
  }, 1000 / 60);
}


/** @type {Array<Array<number>>} */
let newCube = [];

function animate_cube() {
  let dtheta = 0.01;


  if (newCube.length === 0) {
    newCube = cube
  }

  newCube = newCube.map((point) => {
    let p = translate_origin(point, [0, 0, 200])
    p = rotate(dtheta, p, "y")
    // p = rotate(dtheta, p, "z")
    // p = rotate(dtheta, p, "x")
    return translate_origin(p, [0, 0, -200])
  })

  lineDraw.forEach((line) => {
    ctx.beginPath();

    const points = line.map(i => newCube[i])
    if (points.some((p) => p[2] <= 0)) return;

    const d = 70;

    const p_translated = screen(perspective(newCube[line[3]], d))
    ctx.moveTo(p_translated[0], p_translated[1]);

    line.forEach((point) => {
      const p_translated = screen(perspective(newCube[point], d));
      ctx.lineTo(p_translated[0], p_translated[1]);
    });

    ctx.strokeStyle = "#B0E4CC"
    ctx.stroke();
  });

}

/**
 *
 * @param {Array<number>} point
 *
 */
function draw_dot(point, r = 5) {
  ctx.beginPath();
  ctx.arc(r + point[0], r + point[1], r, 0, Math.PI * 2);
  ctx.fillStyle = "green";
  ctx.fill();
}

/**
 * @param {Array<number>} point
 *
 */
function screen(point) {
  return [point[0] + C_WIDTH / 2, C_HEIGHT / 2 - point[1], point[2]];
}

/**
 * 
 * 
 */
function perspective(point, d) {
  return [d * (point[0] / point[2]), d * (point[1] / point[2]), point[2]]
}