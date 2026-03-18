import { rotate } from "./utils.js";

let cube = [
  [-1, -1, 1],
  [1, -1, 1],
  [1, 1, 1],
  [-1, 1, 1],
  [-1, -1, -1],
  [1, -1, -1],
  [1, 1, -1],
  [-1, 1, -1],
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
    ctx.clearRect(0, 0, C_HEIGHT, C_WIDTH);
    animate_cube();
    draw_dot(translate_point([0, 0, 0]));
  }, 1000 / 60);
}

let start_angle = 0;

/** @type {Array<Array<number>>} */
let newCube = [];

function animate_cube() {
  let dtheta = Math.PI / 1000;

  newCube = cube.map((point) => rotate(start_angle, point, "z"));

  newCube = newCube.map((point) => rotate(start_angle, point, "x"));

  newCube = newCube.map((point) =>
    translate_point(rotate(start_angle, point, "y")),
  );

  lineDraw.forEach((line) => {
    ctx.beginPath();
    ctx.moveTo(newCube[line[3]][0], newCube[line[3]][1]);
    line.forEach((point) => {
      ctx.lineTo(newCube[point][0], newCube[point][1]);
    });
    ctx.stroke();
  });

  start_angle += dtheta;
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
function translate_point(point) {
  return [point[0] + C_WIDTH / 2, C_HEIGHT / 2 - point[1], point[2]];
}

/**
 *
 * @param {Array<number>} point
 * @param {number} s
 */
function scalar_mul(point, s) {
  return point.map((value) => value * s);
}
