var orangesRotting = function (grid) {
  let q = [];
  let maxLevel = 0;
  let m = grid.length;
  let n = grid[0].length;

  //check for the already rotten oranges(2s) and maintain level count.
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === 2) {
        q.push([i, j, 0]);
      }
    }
  }

  // now check for the adjacent sides if there are any fresh oranges(1s) that will be rotten and mark them as rotten and update the level count.
  while (q.length) {
    let [x, y, level] = q.shift();
    if (x > 0 && grid[x - 1][y] === 1) {
      grid[x - 1][y] = 2;
      q.push([x - 1, y, level + 1]);
    }
    if (x < m - 1 && grid[x + 1][y] === 1) {
      grid[x + 1][y] = 2;
      q.push([x + 1, y, level + 1]);
    }
    if (y > 0 && grid[x][y - 1] === 1) {
      grid[x][y - 1] = 2;
      q.push([x, y - 1, level + 1]);
    }
    if (y < n - 1 && grid[x][y + 1] === 1) {
      grid[x][y + 1] = 2;
      q.push([x, y + 1, level + 1]);
    }
    maxLevel = Math.max(level, maxLevel);
  }

  //after marking all the possible oranges as rotten, check if there are any fresh oranges which will never be rotten coz there are no adjacent rotten oranges. 
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === 1) {
        return -1;
      }
    }
  }

  return maxLevel;
};

let oranges = [[2,1,1],[1,1,0],[0,1,1]]
console.log(orangesRotting(oranges))
