var input = ``;

var maps = input.split("\n\n").map(region => region.split("\n").map(line => line.split("")));

var deltas = [[0, -1], [1, 0], [0, 1], [-1, 0]];
var explore = (x, y, c, visited = new Set()) => {
  if (map[y][x] === "S") return c;
  if (map[y][x] !== ".") return null;
  var key = `${x},${y}`;
  if (visited.has(key)) return null;
  visited.add(key);
  var distance = null;
  for (var [dx, dy] of deltas) {
    var neighborX = x + dx;
    var neighborY = y + dy;
    var result = explore(neighborX, neighborY, c + 1, visited);
    if (result != null && (distance == null || result < distance)) {
      distance = result;
    }
  }
  visited.delete(key);
  return distance;
}

var calculateDistance = (map) => {
  var robots = [];
  for (var y = 0; y < map.length; y++) {
    for (var x = 0; x < map[y].length; x++) {
      if (map[y][x] === "@") {
        robots.push([x, y]);
        map[y][x] = ".";
      }
    }
  }

  var totalDistance = 0;
  for (var [x, y] of robots) {
    var distance = explore(x, y, 0);
    console.log(`Robot at (${x}, ${y}) has distance to S: ${distance}`);
    totalDistance += distance;
  }

  return totalDistance;
}

var s1 = 1;
for (var i = 0; i < maps.length; i++) {
  var map = maps[i];
  var distance = calculateDistance(map);
  console.log(`Map ${i + 1} total distance: ${distance}`);
  s1 *= distance;
}

console.log("s1", s1);
