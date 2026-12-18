function f(a, b) {
  let s = Math.floor(Math.abs(b - a) / 1000);
  let h = Math.floor(s / 3600);
  let m = Math.floor(s % 3600 / 60);
  s = s % 60;
  return [h, m, s].map(x => String(x).padStart(2, "0")).join(":");
}
