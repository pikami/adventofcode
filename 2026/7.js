var seed = ``;
var pwStart = 1241;
var pwLen = 16;

/*
  len(x) = len(x-1) + x
  len(x) = len(x-2) + (x-1) + x
  len(x) = len(0) + 1 + 2 + 3 + ... + x
  len(x) = len(0) + (x * (x + 1)) / 2
*/
var clen = (iters) => (iters * (iters + 1)) / 2 + seed.length;

/*
  len(x) = len(0) + (x * (x + 1)) / 2
  len(x) - len(0) = (x * (x + 1)) / 2
  2 * (len(x) - len(0)) = x * (x + 1) = x^2 + x
  x^2 + x - 2 * (len(x) - len(0)) = 0
*/
var iForLen = (len) => {
    var a = 1;
    var b = 1;
    var c = -2 * (len - seed.length);
    var d = b * b - 4 * a * c;
    var x1 = (-b + Math.sqrt(d)) / (2 * a);
    var x2 = (-b - Math.sqrt(d)) / (2 * a);
    return Math.max(x1, x2) + 1;
}

var getTakenFrom = (pos) => {
    var iter = parseInt(iForLen(pos));
    var len = clen(iter);
    var takenFrom = iter + (len - pos) - 2;
    return takenFrom;
}

var getPassword = (start, len) => {
    var pw = "";
    for (var i = 0; i < len; i++) {
        var pos = start + i - 1;
        var takenFrom = getTakenFrom(pos);
        while (takenFrom >= seed.length) {
            takenFrom = getTakenFrom(takenFrom);
        }
        console.log(`i: ${i}, pos: ${pos}, takenFrom: ${takenFrom}, char: ${seed.charAt(takenFrom)}`);
        pw += seed.charAt(takenFrom);
    }
    return pw;
}

var s1 = getPassword(pwStart, pwLen);
var s2 = getPassword(pwStart + 100000000000000, pwLen);

console.log({ s1, s2 });
