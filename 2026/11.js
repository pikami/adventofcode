var input = ``;

var acc = 2026;
input.split("\n").forEach(line => {
  var [operation, condition] = line.split(" if ");
  if (!condition || eval(condition)) {
    eval(operation);
  }
})

console.log("s1", acc);
