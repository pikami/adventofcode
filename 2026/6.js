var input = ``;

var g = {};
for (var l of input.split('\n')) {
  var [a, bs] = l.split('-');
  for (var b of bs.split(',')) {
    g[a] ??= { id: a, conns: [] };
    g[b] ??= { id: b, conns: [] };
    g[a].conns.push(b);
    g[b].conns.push(a);
  }
}

var bfsDst = (startId) => {
  var visited = new Set([startId]);
  var queue = [...g[startId].conns];
  var dst = 0;
  var dstFromCorner = {};

  while (queue.length > 0) {
    dst++;
    var newQueue = [];
    for (var nodeId of queue) {
      dstFromCorner[nodeId] = dst;
      for (var nextNodeId of g[nodeId].conns) {
        if (visited.has(nextNodeId)) continue;
        visited.add(nextNodeId);
        newQueue.push(nextNodeId);
      }
    }
    queue = newQueue;
  }

  return dstFromCorner;
}

var gridMaxX = Math.sqrt(Object.keys(g).length);
var corners = Object.values(g).filter(x => x.conns.length == 2);

var c1 = Object.entries(bfsDst(corners[0].id)).filter(x => x[1] == gridMaxX - 1).map(x => x[0]);
var c2 = Object.entries(bfsDst(corners[1].id)).filter(x => x[1] == gridMaxX - 1).map(x => x[0]);
var c3 = Object.entries(bfsDst(corners[2].id)).filter(x => x[1] == gridMaxX - 1).map(x => x[0]);
var c4 = Object.entries(bfsDst(corners[3].id)).filter(x => x[1] == gridMaxX - 1).map(x => x[0]);

var s1 = c1.filter(x => c2.includes(x)).filter(x => c3.includes(x)).filter(x => c4.includes(x))[0];

// find de fuco
var getPossibleCoords = (targetLight) => {
    var bounds = undefined;
    for (var light of knownLights) {
        var dst = Object.entries(bfsDst(light.id)).find(x => x[0] == targetLight)[1];
        light.dst = dst;

        if (bounds === undefined) {
            bounds = {
            minX: light.x - light.dst,
            maxX: light.x + light.dst,
            minY: light.y - light.dst,
            maxY: light.y + light.dst,
            };
        } else {
            bounds.minX = Math.max(bounds.minX, light.x - light.dst);
            bounds.maxX = Math.min(bounds.maxX, light.x + light.dst);
            bounds.minY = Math.max(bounds.minY, light.y - light.dst);
            bounds.maxY = Math.min(bounds.maxY, light.y + light.dst);
        }
    }

    var matches = [];
    for (var y = bounds.minY; y <= bounds.maxY; y++) {
        for (var x = bounds.minX; x <= bounds.maxX; x++) {
            var fitsAll = knownLights.every(l => Math.abs(x - l.x) + Math.abs(y - l.y) === l.dst);
            if (fitsAll) matches.push({ x, y });
        }
    }

    for (var light of knownLights) {
        light.dst = undefined;
    }

    return matches;
};

var s2 = "";
var targetLight = "2026";
var knownLights = [
    {x: 47, y: 30, id: "1"},
    {x: 29, y: 59, id: "2"},
    {x: 56, y: 35, id: "3"}
];
var unknownLights = Object.values(g)
  .filter(x => !knownLights.some(y => y.id == x.id))
  .sort(() => Math.random() - 0.5); // let's gamble xd
while (true) {
    var matches = getPossibleCoords(targetLight);
    if (matches.length < 2) {
        s2 = `${matches[0].x},${matches[0].y}`;
        break;
    }

   // take random unknown light and try to find coords for it
   var unknownLight = unknownLights.shift();
   var coords = getPossibleCoords(unknownLight.id);
   if (coords.length == 1) {
    knownLights.push({x: coords[0].x, y: coords[0].y, id: unknownLight.id});
    console.log(`Found coords for ${unknownLight.id}: ${coords[0].x}, ${coords[0].y}`);
   }
}

console.log({s1, s2});
