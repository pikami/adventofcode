wp = Array.from("roygbvroygbv");
prog = Array.from("");

colors = new Set(wp);

distances = [];
for (i = 0; i < colors.size; i++) {
  for (o = 0; o < colors.size; o++) {
    startI = wp.findIndex(x => x == wp[i]);
    endI = wp.findIndex((x, i) => i > startI && x == wp[o]);
    distances.push({
      from: wp[i],
      to: wp[o],
      distance: endI - startI
    });
  }
}
distances = distances.sort((a, b) => b.distance - a.distance)
getDistance = (start, end) => distances.find(x => x.from == start && x.to == end).distance;

// Given prog
s1 = prog.reduce((a,x) => ({
  dst: a.dst + getDistance(a.pos, x),
  pos: x
}), {
  pos: "r",
  dst: 0
}).dst;

// Rearanged for max
counts = prog.reduce((a, x) => {
  a[x] ??= 0;
  a[x]++;
  return a;
}, {});

currentPos = "r";
totalDistance = 0;

while (true) {
  totalDistance += counts[currentPos] * colors.size;
  counts[currentPos] = 0;

  nextStop = distances.find(x => x.from == currentPos && counts[x.to] > 0);
  if (!nextStop) break;

  totalDistance += nextStop.distance;
  counts[nextStop.to]--;
	currentPos = nextStop.to;
}

// Ans
console.log({
  s1,
  s2: totalDistance
});
