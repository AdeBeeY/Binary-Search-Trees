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

  //    Insert Item
  insert(value) {
    const insertRecursively = (node, value) => {
      if (node === null) return new Node(value);

      if (value < node.data) {
        node.left = insertRecursively(node.left, value);
      } else if (value > node.data) {
        node.right = insertRecursively(node.right, value);
      }
      // If equal, do nothing (remove duplicates rule)
      return node;
    };

    this.root = insertRecursively(this.root, value);
  }

  //    Delete item
  deleteItem(value) {
    const deleteRecursively = (node, value) => {
      if (node === null) return null;

      if (value < node.data) {
        node.left = deleteRecursively(node.left, value);
        return node;
      }

      if (value > node.data) {
        node.right = deleteRecursively(node.right, value);
        return node;
      }

      // Node is found — now handle the 3 cases;

      // Case 1: No children
      if (!node.left && !node.right) return null;

      // Case 2: One child
      if (!node.left) return node.right;
      if (!node.right) return node.left;

      // Case 3: Two children
      // Find inorder successor (smallest value in right subtree)
      let successor = node.right;
      while (successor.left !== null) {
        successor = successor.left;
      }

      // Replace node's value with successor's
      node.data = successor.data;

      // Delete the successor
      node.right = deleteRecursively(node.right, successor.data);

      return node;
    };

    this.root = deleteRecursively(this.root, value);
  }

  //    find(value)
  find(value) {
    let current = this.root;

    while (current !== null) {
      if (value === current.data) return current;

      if (value < current.data) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return null; // Not found
  }

  //   LevelOrderForEach (Itereation Version)
  levelOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required");
    }

    if (!this.root) return;

    const queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift();

      callback(node); // perform action on this node

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  // LevelOrderForEach (Recursion Version)
  levelOrderForEachRecursive(callback, queue = [this.root]) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required");
    }

    if (queue.length === 0) return;

    const node = queue.shift();

    callback(node);

    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);

    this.levelOrderForEachRecursive(callback, queue);
  }

  //   InOrderForEach (Version)
  inOrderForEach(callback, node = this.root) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required");
    }

    if (node === null) return;

    this.inOrderForEach(callback, node.left); // Left
    callback(node); // Visit
    this.inOrderForEach(callback, node.right); // Right
  }

  //   PreOrderForEach (Version)
  preOrderForEach(callback, node = this.root) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required");
    }

    if (node === null) return;

    callback(node); // Visit
    this.preOrderForEach(callback, node.left); // Left
    this.preOrderForEach(callback, node.right); // Right
  }

  //   PostOrderForEach (Version)
  postOrderForEach(callback, node = this.root) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required");
    }

    if (node === null) return;

    this.postOrderForEach(callback, node.left); // Left
    this.postOrderForEach(callback, node.right); // Right
    callback(node); // Visit
  }

  //    Height function
  height(value) {
    const node = this.find(value);
    if (!node) return null; // value not found

    const calcHeight = (node) => {
      if (node === null) return -1; // base case
      const leftHeight = calcHeight(node.left);
      const rightHeight = calcHeight(node.right);
      return Math.max(leftHeight, rightHeight) + 1;
    };

    return calcHeight(node);
  }

  //    Depth function
  depth(value) {
    let current = this.root;
    let depthCounter = 0;

    while (current !== null) {
      if (value === current.data) {
        return depthCounter;
      }

      if (value < current.data) {
        current = current.left;
      } else {
        current = current.right;
      }

      depthCounter++;
    }

    return null; // value not found
  }

  //    isBalanced Function
  isBalanced(node = this.root) {
    const checkBalance = (node) => {
      if (node === null) return 0;

      const leftHeight = checkBalance(node.left);
      if (leftHeight === -1) return -1;

      const rightHeight = checkBalance(node.right);
      if (rightHeight === -1) return -1;

      if (Math.abs(leftHeight - rightHeight) > 1) return -1;

      return Math.max(leftHeight, rightHeight) + 1;
    };

    return checkBalance(node) !== -1;
  }

  //    rebalance Function
  rebalance() {
    const values = [];

    // In-order traversal to get sorted values
    this.inOrderForEach((node) => values.push(node.data));

    // Rebuild balanced tree
    this.root = this.buildTree(values);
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

//  Helper Function
function generateRandomArray(size = 15, max = 100) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * max));
}

//  Driver Script

// 1. Create a BST from random numbers < 100
const randomArray = generateRandomArray();
console.log("Random Array:", randomArray);

const tree2 = new Tree(randomArray);

// 2. Confirm the tree is balanced
console.log("Is tree balanced?", tree2.isBalanced());

// 3. Print elements in different traversal orders
console.log("\nLevel Order:");
tree2.levelOrderForEach((node) => console.log(node.data));

console.log("\nPre Order:");
tree2.preOrderForEach((node) => console.log(node.data));

console.log("\nPost Order:");
tree2.postOrderForEach((node) => console.log(node.data));

console.log("\nIn Order:");
tree2.inOrderForEach((node) => console.log(node.data));

// 4. Unbalance the tree by adding numbers > 100
tree2.insert(101);
tree2.insert(150);
tree2.insert(200);
tree2.insert(300);
tree2.insert(400);

// 5. Confirm the tree is unbalanced
console.log(
  "\nIs tree balanced after inserting large values?",
  tree2.isBalanced()
);

// 6. Rebalance the tree. Visually confirm structure before and after rebalance
console.log("\nStructure before Rebalance:");
tree2.prettyPrint();

tree2.rebalance();

console.log("\nStructure after Rebalance:");
tree2.prettyPrint();

// 7. Confirm the tree is balanced again
console.log("Is tree balanced after rebalance?", tree2.isBalanced());

// 8. Print elements again in all traversal orders
console.log("\nLevel Order (After Rebalance):");
tree2.levelOrderForEach((node) => console.log(node.data));

console.log("\nPre Order (After Rebalance):");
tree2.preOrderForEach((node) => console.log(node.data));

console.log("\nPost Order (After Rebalance):");
tree2.postOrderForEach((node) => console.log(node.data));

console.log("\nIn Order (After Rebalance):");
tree2.inOrderForEach((node) => console.log(node.data));

const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);

console.log(tree.root);
tree.prettyPrint();

tree.insert(15);
tree.insert(5);
tree.deleteItem(7);

tree.prettyPrint();
console.log(tree.find(1));
console.log(tree.find(2));

tree.levelOrderForEach((node) => {
  console.log("Visited:", node.data);
});

// Or recursive:
tree.levelOrderForEachRecursive((node) => {
  console.log("Visited Recursively:", node.data);
});

console.log("In-order:");
tree.inOrderForEach((node) => console.log(node.data));

console.log("Pre-order:");
tree.preOrderForEach((node) => console.log(node.data));

console.log("Post-order:");
tree.postOrderForEach((node) => console.log(node.data));

console.log("Tree Height:");
console.log(tree.height(4));
console.log(tree.depth(4));
