m = ``;

map = m.split('\n').map(x => Array.from(x));
maxX = map[0].length;
maxY = map.length;
squaresCount = 0;
allRotationSquares = 0;

for (let x = 0; x < maxX; x++) {
  for (let y = 0; y < maxY; y++) {
    if (map[y][x] !== "#") continue;
    
    // Side squares
    for (let d = 1; d + y < maxY; d++) {
      if (map[y][x+d] == "#"
          && map[y+d][x] == "#"
          && map[y+d][x+d] == "#") squaresCount++;
    }

    // All possible rotations
    for (let dx = -maxX; dx <= maxX; dx++) {
      for (let dy = -maxY; dy <= maxY; dy++) {
        if (dx === 0 && dy === 0) continue;

        let x1 = x + dx;
        let y1 = y + dy;

        let x2 = x - dy;
        let y2 = y + dx;

        let x3 = x + dx - dy;
        let y3 = y + dy + dx;

        if (
          x1 < 0 || x1 >= maxX ||
          x2 < 0 || x2 >= maxX ||
          x3 < 0 || x3 >= maxX ||
          y1 < 0 || y1 >= maxY ||
          y2 < 0 || y2 >= maxY ||
          y3 < 0 || y3 >= maxY
        ) continue;

        if (
          map[y][x] === "#" &&
          map[y1][x1] === "#" &&
          map[y2][x2] === "#" &&
          map[y3][x3] === "#"
        ) {
          allRotationSquares++;
        }
      }
    }
  }
}

console.log({
  s1: squaresCount,
  s2: allRotationSquares / 4
});
