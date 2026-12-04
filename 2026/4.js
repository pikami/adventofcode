codes = ``.split('\n').map(x => x.split(""))

ggwpl = (code, len) => {
  var pattern = Array.from(new Array(len)).map(_ => "?");
  for (var chunkI = 0; chunkI < code.length; chunkI += len) {
    for (var i = 0; i < len && chunkI + i < code.length; i++) {
      if (code[chunkI + i] == "?") continue;
      if (pattern[i] == "?") pattern[i] = code[chunkI + i];
      if (pattern[i] != code[chunkI + i]) return false;
    }
  }
  return true;
}

ggwp = (code) => {
  for (var l = 1; l <= code.length; l++) {
    if (ggwpl(code, l)) {
      return l;
    }
  }
}

var s1 = codes.reduce((a, code) => a + ggwp(code), 0);
var s2 = ggwp(codes.flatMap(x => x));

console.log({
  s1,
  s2
});
