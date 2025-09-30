var findContentChildren = function (g, s) {
  let count = 0;
  g.sort();
  s.sort();
  let i = 0;
  let j = 0;
  while (j < s.length) {
    if (s[j] >= g[i]) {
      count++;
      i++;
    }
    j++;
  }
  return count;
};

g = [10, 9, 8, 7];

s = [5, 6, 7, 8];

console.log(findContentChildren(g, s));
