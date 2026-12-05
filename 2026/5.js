var input = ``;
var ops = Array.from(input.matchAll(/\[[^\]]+\]/g)).flatMap(x => x).map(x => x.substring(1, x.length-1));

var exec = (dsp, op) => {
  // mul
  if (op[0] == "*") {
    dsp *= parseInt(op.substring(1));
    return dsp;
  }
  // div
  if (op[0] == "/") {
    dsp /= parseInt(op.substring(1));
    return parseInt(dsp);
  }
  // replace
  if (op[1] == "-" && op[2] == ">") {
    dsp = parseInt(`${dsp}`.replaceAll(op[0], op[3]));
    return dsp;
  }
  // oct
  if (op == "oct") {
    dsp = parseInt(dsp.toString(8));
    return dsp;
  }
  // bksp
  if (op == "bksp") {
    dsp /= 10;
    return parseInt(dsp);
  }
  // num
  dsp *= 10;
  dsp += parseInt(op);
  return dsp;
}

// S1
var pushOp = (dsp, d = 0) => {
  if (d == 3) return [dsp];
  var nums = [];
  for (var i = 0; i < ops.length; i++) {
    nums = nums.concat(pushOp(exec(dsp, ops[i]), d+1));
  }
  return nums;
}

var s1 = (new Set(pushOp(0))).values().reduce((a, x) => a + x, 0); // 24948

// S2
var seen = new Set();
var explore = (dsp) => {
  if (seen.has(dsp)) return;
  if (dsp > 9999) return;
  seen.add(dsp);
  for (var i = 0; i < ops.length; i++) {
    explore(exec(dsp, ops[i]));
  }
}

explore(0);
var s2 = seen.values().reduce((a, x) => a + x, 0)

console.log({
  s1, // 24948
  s2 // 37933554
});
