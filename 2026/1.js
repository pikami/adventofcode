const input = ``;
const counts = Object.entries(input.split('\n').reduce((a, x) => {
  a[x] ??= 0;
  a[x]++;
  return a;
}, {}))
  .map(x => ({ id: parseInt(x[0]), count: x[1]}))
  .sort((a, b) => a.count - b.count);
console.log({
  s1: counts.slice(-3).reduce((a, x) => a * x.id, 1),
  s2: counts.slice(0, 3).reduce((a, x) => a * x.id, 1)
});
