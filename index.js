// ---------------- Node ----------------
class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor(array = []) {
    this.root = this.buildTree(array);
  }

  // ---------------- Tree ----------------
  buildTree(array) {
    if (!Array.isArray(array) || array.length === 0) return null;
    const sorted = [...new Set(array)].sort((a, b) => a - b);

    const buildRecursive = (arr, start, end) => {
      if (start > end) return null;
      const mid = Math.floor((start + end) / 2);
      const node = new Node(arr[mid]);
      node.left = buildRecursive(arr, start, mid - 1);
      node.right = buildRecursive(arr, mid + 1, end);
      return node;
    };

    return buildRecursive(sorted, 0, sorted.length - 1);
  }

  // ---------------- FindValue ----------------
  find(value) {
    const searchNode = (node, value) => {
      if (!node) return null;
      if (value === node.data) return node;
      if (value < node.data) return searchNode(node.left, value);
      return searchNode(node.right, value);
    };
    return searchNode(this.root, value);
  }

  // ---------------- InsertValue ----------------
  insert(value) {
    const addNode = (node, value) => {
      if (!node) return new Node(value);
      if (value === node.data) return node; // 중복 무시
      if (value < node.data) node.left = addNode(node.left, value);
      else node.right = addNode(node.right, value);
      return node;
    };
    this.root = addNode(this.root, value);
  }

  // ---------------- DeleteValue ----------------
  deleteItem(value) {
    const getMinNode = (node) => {
      while (node.left) node = node.left;
      return node;
    };

    const deleteNode = (node, value) => {
      if (!node) return null;

      if (value < node.data) node.left = deleteNode(node.left, value);
      else if (value > node.data) node.right = deleteNode(node.right, value);
      else {
        if (!node.left && !node.right) return null;
        if (!node.left) return node.right;
        if (!node.right) return node.left;

        const temp = getMinNode(node.right);
        node.data = temp.data;
        node.right = deleteNode(node.right, temp.data);
      }
      return node;
    };

    this.root = deleteNode(this.root, value);
  }

  // ---------------- BFS: ----------------
  levelOrderForEach(callback) {
    if (typeof callback !== 'function') throw new Error("Callback is required");
    if (!this.root) return;

    const queue = [this.root];
    while (queue.length > 0) {
      const node = queue.shift();
      callback(node);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  // ---------------- DFS: ----------------
  inOrderForEach(callback, node = this.root) {
    if (typeof callback !== 'function') throw new Error("Callback is required");
    if (!node) return;
    this.inOrderForEach(callback, node.left);
    callback(node);
    this.inOrderForEach(callback, node.right);
  }

  // ---------------- DFS: ----------------
  preOrderForEach(callback, node = this.root) {
    if (typeof callback !== 'function') throw new Error("Callback is required");
    if (!node) return;
    callback(node);
    this.preOrderForEach(callback, node.left);
    this.preOrderForEach(callback, node.right);
  }

  // ---------------- DFS: ----------------
  postOrderForEach(callback, node = this.root) {
    if (typeof callback !== 'function') throw new Error("Callback is required");
    if (!node) return;
    this.postOrderForEach(callback, node.left);
    this.postOrderForEach(callback, node.right);
    callback(node);
  }

  // ---------------- Height ----------------
  height(node) {
    if (!node) return 0;
    return 1 + Math.max(this.height(node.left), this.height(node.right));
  }

  // ---------------- Depth ----------------
  depth(value, node = this.root, currentDepth = 0) {
    if (!node) return null;
    if (value === node.data) return currentDepth;
    if (value < node.data) return this.depth(value, node.left, currentDepth + 1);
    return this.depth(value, node.right, currentDepth + 1);
  }

  // ---------------- Balanced? ----------------
  isBalanced(node = this.root) {
    if (!node) return true;

    const leftHeight = this.height(node.left);
    const rightHeight = this.height(node.right);

    if (Math.abs(leftHeight - rightHeight) > 1) return false;

    return this.isBalanced(node.left) && this.isBalanced(node.right);
  }

  // ---------------- ReValance ----------------
  rebalance() {
    const values = [];
    this.inOrderForEach(node => values.push(node.data));
    this.root = this.buildTree(values);
  }
}

// ---------------- Pretty Print ----------------
const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (!node) return;
  if (node.right) prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  if (node.left) prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

// ---------------- Test ----------------
const getRandomArray = (size = 15, max = 100) => Array.from({ length: size }, () => Math.floor(Math.random() * max));

const numbers = getRandomArray();
const tree = new Tree(numbers);

console.log("==== 초기 트리 ====");
prettyPrint(tree.root);
console.log("균형 여부:", tree.isBalanced());

console.log("\n==== 순회 ====");
console.log("Level-order:");
tree.levelOrderForEach(n => console.log(n.data));
console.log("In-order:");
tree.inOrderForEach(n => console.log(n.data));
console.log("Pre-order:");
tree.preOrderForEach(n => console.log(n.data));
console.log("Post-order:");
tree.postOrderForEach(n => console.log(n.data));

console.log("\n==== 트리 변형 ====");
[101, 150, 200].forEach(n => tree.insert(n));
console.log("삽입 후 트리:");
prettyPrint(tree.root);
console.log("균형 여부:", tree.isBalanced());

console.log("\n==== 재균형 ====");
tree.rebalance();
console.log("재균형 후 트리:");
prettyPrint(tree.root);
console.log("균형 여부:", tree.isBalanced());
