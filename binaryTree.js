class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor() {
    this.root = null;
  }

  append(val, directions) {
    let node = new Node(val);

    if (!this.root && !directions) {
      this.root = node;
    } else {
      let p = this.root;
      for (let i = 0; i < directions.length - 1; i++) {
        let dir =
          directions[i] === "left"
            ? p.left
              ? p.left
              : null
            : p.right
            ? p.right
            : null;
        if (!dir) {
          throw new Error("invalid directions");
        } else {
          p = dir;
        }
      }
      if (directions[directions.length - 1] === "left") {
        p.left = node;
      } else {
        p.right = node;
      }
    }
    return this.root;
  }
}

let p = new Tree();
p.append(6);

let q = new Tree();
q.append(1);

let tree = new Tree();
tree.append(3);
tree.append(1, ["right"]);
tree.append(5, ["left"]);
tree.append(8, ["right", "right"]);
tree.append(0, ["right", "left"]);
tree.append(2, ["left", "right"]);
tree.append(6, ["left", "left"]);
tree.append(7, ["left", "right", "left"]);
tree.append(4, ["left", "right", "right"]);

var lowestCommonAncestor = function (root, p, q) {
  let ans = null;
  function trav(curr) {
    let count = 0;
    if (!curr) return 0;
    let leftCount = trav(curr.left);
    let rightCount = trav(curr.right);
    if (curr.val === p.val || curr.val === q.val) count++;
    count = count + leftCount + rightCount;
    if (count === 2) ans = curr;
    return count;
  }
  trav(root);
  return ans;
};

let ans = lowestCommonAncestor(tree.root, p.root, q.root);

console.log(ans);
