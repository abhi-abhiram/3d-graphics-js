const Rx = [
  [1, 0, 0],
  [0, Math.cos, neg_of(Math.sin)],
  [0, Math.sin, Math.cos],
];

const Ry = [
  [Math.cos, 0, Math.sin],
  [0, 1, 0],
  [neg_of(Math.sin), 0, Math.cos],
];

const Rz = [
  [Math.cos, neg_of(Math.sin), 0],
  [Math.sin, Math.cos, 0],
  [0, 0, 1],
];

/**
 *
 * Rotates a point by an angle about an axis
 *  
 * @param {Array<number>} point point which is to be rotated
 * @param {number} angle angle by which the point is rotated 
 * @param {'x' | 'y' | 'z'} [axis="x"] axis around which the point is rotated  
 *
 * @return {Array<number>}
 */
export function rotate(angle, point, axis = "x") {
  const getRMatrix = () => {
    return {
      x: Rx,
      y: Ry,
      z: Rz,
    }[axis];
  };

  const R_Matrix = getRMatrix();

  const newPoint = [];

  for (let i = 0; i < 3; i++) {
    let point_i = 0;

    for (let j = 0; j < 3; j++) {
      let multiplier = R_Matrix[i][j];
      point_i +=
        typeof multiplier === "number"
          ? multiplier * point[j]
          : multiplier(angle) * point[j];
    }

    newPoint.push(point_i);
  }

  return newPoint;
}



/**
 * @param {((num:number)=>number)} num
 *
 * @returns {(num:number)=>number}
 */
export function neg_of(num) {
  return (input) => -1 * num(input);
}

/**
 * @param {Array<number>} origin 
 * @param {Array<number>} point
 */
export function translate_origin(point, origin) {
  return [point[0] - origin[0], point[1] - origin[1], point[2] - origin[2]]
}

/**
 *
 * @param {Array<number>} point
 * @param {number} s
 */
export function scalar_mul(point, s) {
  return point.map((value) => value * s);
}
