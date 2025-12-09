class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}
class Tree {
  constructor(array) {
    this.root = this.buildTree(array);
  }

  // Balanced Binary Search Tree
  buildTree(array) {
    // Sort and remove duplicates
    const cleanAndSorted = [...new Set(array.sort((a, b) => a - b))];

    // Recursivie buildTree
    function buildRecursive(arr) {
      if (arr.length === 0) return null;

      const mid = Math.floor(arr.length / 2);
      const root = new Node(arr[mid]);

      root.left = buildRecursive(arr.slice(0, mid));
      root.right = buildRecursive(arr.slice(mid + 1));

      return root;
    }

    return buildRecursive(cleanAndSorted);
  }

  prettyPrint = (node = this.root, prefix = "", isLeft = true) => {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      this.prettyPrint(
        node.right,
        `${prefix}${isLeft ? "│   " : "    "}`,
        false
      );
    }
    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
    if (node.left !== null) {
      this.prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
    }
  };
}

const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);

console.log(tree.root);

tree.prettyPrint();
