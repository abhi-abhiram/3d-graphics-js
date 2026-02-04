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

  ctx.beginPath();
  ctx.arc(ORIGIN[0], ORIGIN[1], 170, 0, 2 * Math.PI);
  ctx.closePath();
  ctx.strokeStyle = "rgb(225, 242, 254)";
  ctx.lineWidth = 5;
  ctx.stroke();
}

draw();
