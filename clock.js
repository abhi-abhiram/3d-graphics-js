function draw() {
  const canvas = /** @type {HTMLCanvasElement} */ (
    document.getElementById("canvas")
  );
  const ctx = canvas.getContext("2d");

  const { width: CANVAS_WIDTH, height: CANVAS_HEIGHT } = canvas;

  ctx.beginPath();
  const ORIGIN = [CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2];
  ctx.arc(ORIGIN[0], ORIGIN[1], 200, 0, 2 * Math.PI);
  ctx.closePath();
  ctx.fillStyle = "rgb(73,57,44)";
  ctx.fill();

  ctx.fillStyle = "rgb(225, 242, 254)";
  ctx.fillRect(200 * Math.cos(Math.PI), 60, 5, 30);

  // for (let i = 1; i <= 12; i++) {}
}

export { draw };
