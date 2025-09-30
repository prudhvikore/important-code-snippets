needle = "abcabb";

var strStr = function (haystack, needle) {
  let i = 0;
  let j = 1;
  let lps = [0];
  let n = needle.length;

  while (j < n) {
    if (needle[i] == needle[j]) {
      lps[j] = i + 1;
      i++;
      j++;
    } else {
      if (i === 0) {
        lps[j] = 0;
        j++;
      } else {
        i = lps[i - 1];
      }
    }
  }

  i = 0;
  j = 0;

  let m = haystack.length;

  while (i < m) {
    if (haystack[i] == needle[j]) {
      i++;
      j++;
    } else {
      if (j == 0) {
        i++;
      } else {
        j = lps[j - 1];
      }
    }
    if (j == n) {
      return i - n;
    }
  }

  return -1;
};
