var input = ``;

var map = input
  .split("\n")
  .map(line => `#${line}#`.split(""));
map.unshift(Array(map[0].length).fill("#"));
map.push(Array(map[0].length).fill("#"));

var printMap = () => map.forEach(line => console.log(line.join("")));
printMap();

/*
# is an obstruction; no traces can pass through this tile.
. is a damaged trace. A trace clearly was supposed to be here, but you can't tell what shape it needs to be.
| is a vertical trace. It connects to the tiles above and below it.
- is a horizontal trace. It connects to its left and right.
F connects to the tile below it and the tile to the right.
7 connects to the tile below it and the tile to the left.
L connects to the tile above it and the tile to the right.
J connects to the tile above it and the tile to the left.
*/
var shapes = {
  '#': { connects: [], cost: 0 },
  '.': { connects: [], cost: 0 },
  '|': { connects: [[0, -1], [0, 1]], cost: 2 },
  '-': { connects: [[-1, 0], [1, 0]], cost: 3 },
  'F': { connects: [[0, 1], [1, 0]], cost: 5 },
  '7': { connects: [[0, 1], [-1, 0]], cost: 7 },
  'L': { connects: [[0, -1], [1, 0]], cost: 11 },
  'J': { connects: [[0, -1], [-1, 0]], cost: 13 },
};

var deltas = [[-1, 0], [1, 0], [0, -1], [0, 1]];

var checkQueue = [];

for (var y = 1; y < map.length - 1; y++) {
  for (var x = 1; x < map[y].length - 1; x++) {
    checkQueue.push([x, y]);
  }
}

var getTileRules = (x, y) => {
  var desiredConnects = [];
  var mustNotConnects = [];
  for (var [dx, dy] of deltas) {
    var neighborShape = map[y + dy][x + dx];
    var neighborConnects = shapes[neighborShape].connects
      .some(([ndx, ndy]) => ndx === -dx && ndy === -dy);
    if (neighborConnects) {
      desiredConnects.push([dx, dy]);
    } else if (neighborShape !== ".") {
      mustNotConnects.push([dx, dy]);
    }
  }
  return { desiredConnects, mustNotConnects };
}

while (checkQueue.length > 0) {
  var [x, y] = checkQueue.shift();
  if (map[y][x] !== ".") continue;

  var { desiredConnects, mustNotConnects } = getTileRules(x, y);

  var place = ".";
  if (desiredConnects.length === 2) {
    var [shape, _] = Object.entries(shapes).find(([shape, { connects }]) =>
      desiredConnects.every(([dx, dy]) =>
        connects.some(([cdx, cdy]) => cdx === dx && cdy === dy)));
    place = shape;
  } else if (mustNotConnects.length === 2) {
    var [shape, _] = Object.entries(shapes).find(([shape, { connects }]) =>
      connects.length === 2 &&
      mustNotConnects.every(([dx, dy]) =>
        !connects.some(([cdx, cdy]) => cdx === dx && cdy === dy)));
    place = shape;
  }

  if (place === ".") continue;

  map[y][x] = place;
  //printMap();

  for (var [dx, dy] of deltas) {
    var neighborX = x + dx;
    var neighborY = y + dy;
    if (map[neighborY][neighborX] === ".") {
      checkQueue.push([neighborX, neighborY]);
    }
  }
}

var calculateTileCost = (x, y) => {
  var shape = map[y][x];
  var baseCost = shapes[shape].cost;
  var positionFactor = 1 + (y - 1) + (1000 * (x - 1));
  return baseCost * positionFactor;
}

var calculateTotalCost = () => {
  var totalCost = 0;
  for (var y = 0; y < map.length; y++) {
    for (var x = 0; x < map[y].length; x++) {
      totalCost += calculateTileCost(x, y);
    }
  }
  return totalCost;
}

console.log("s1", calculateTotalCost());
