import type { Lesson } from "./types";
export type { Lesson, QuizQuestion, PYQItem } from "./types";

// Keyed by topic id from syllabus.ts.
// Only topics that have been taught so far get real content.
// Everything else shows a "not yet generated" placeholder in the UI.
export const lessons: Record<string, Lesson> = {
  "ads-u1-t1": {
    intro: "Trees are the first **non-linear** data structure in this subject. Every later topic, including BSTs, AVL trees, heaps and B-trees, uses the vocabulary in this lesson, and examiners ask for it directly in 2–6 mark questions.",
    objectives: [
      "Define node, root, edge, parent, child, sibling, leaf and internal node",
      "Find the degree of a node and the degree of a tree",
      "Tell **level/depth** apart from **height**, and compute each on a given tree",
      "Draw a labelled terminology diagram in the exam",
    ],
    difficulty: "Easy",
    minutes: 25,
    concept: {
      what: "A **tree** is a finite set of nodes. One special node is the **root**, and the remaining nodes split into disjoint subsets, each of which is itself a tree (a *subtree*). So data **branches out** from one starting point instead of sitting in a line.",
      why: "Arrays and linked lists are **linear**, with one item after another. A lot of real data is **hierarchical**: folders inside folders, managers above employees, chapters above sections. A tree stores that hierarchy naturally. A well-shaped tree also lets you search, insert and delete in about **log n** steps instead of n.",
      how: "Each node stores data plus links to its **children**. Start at the root and follow child links downwards. Every node except the root has **exactly one parent**, so there is exactly **one path** from the root to any node. A tree with *n* nodes therefore has **n − 1 edges**.",
      where: "File systems (folders), the HTML DOM, organisation charts, compiler **expression trees**, database indexes (B/B+ trees), decision trees in machine learning, and routing tables.",
      terminology: [
        { term: "Node", definition: "An element of the tree; holds data and links to its children." },
        { term: "Edge", definition: "The link between a parent and its child." },
        { term: "Root", definition: "The topmost node; the only node with **no parent**." },
        { term: "Leaf", definition: "A node with **no children** (degree 0). Also called a terminal node." },
      ],
    },
    definitions: [
      { term: "Parent / Child", definition: "If there is an edge from X down to Y, X is the **parent** of Y and Y is a **child** of X." },
      { term: "Siblings", definition: "Nodes that have the **same parent**." },
      { term: "Internal node", definition: "A node with **at least one child** (a non-terminal node)." },
      { term: "Degree of a node", definition: "The **number of children** of that node." },
      { term: "Degree of a tree", definition: "The **maximum degree** of any node in the tree." },
      { term: "Level / Depth", definition: "Number of edges from the root to the node. Root is at **level 0**. Some books start at level 1, so state your convention in the exam." },
      { term: "Height of a node", definition: "Number of edges on the **longest downward path** from the node to a leaf. A leaf has height 0." },
      { term: "Height of a tree", definition: "Height of the root = the depth of the deepest leaf." },
      { term: "Ancestor / Descendant", definition: "Ancestors are the nodes on the path from the root to a node; descendants are all nodes below it." },
      { term: "Subtree", definition: "A node together with **all its descendants**." },
      { term: "Forest", definition: "A set of **disjoint trees**. Deleting the root of a tree leaves a forest of its subtrees." },
    ],
    sections: [
      {
        title: "Reading the terms off one tree",
        markdown: `Use the tree in the diagram below (A is the root):

| Term | Answer for this tree |
|---|---|
| Root | A |
| Children of A | B, C, D |
| Siblings | B, C, D (same parent A); E and F (same parent B) |
| Leaves | C, F, G, H |
| Internal nodes | A, B, D, E |
| Degree of A, B, D, E | 3, 2, 1, 1 |
| Degree of tree | 3 (maximum, at A) |
| Level of H | 3 |
| Height of B | 2 (B → E → H) |
| Height of tree | 3 (A → B → E → H) |
| Edges | 7 = 8 nodes − 1 |`,
      },
      {
        title: "Depth vs height: the most confused pair",
        markdown: `1. **Depth (level)** is measured **top-down**: root → node. It answers *"how far down is this node?"*
2. **Height** is measured **bottom-up**: node → deepest leaf below it. It answers *"how tall is the part of the tree under this node?"*
3. For the **whole tree**, height of tree = height of root = maximum depth of any leaf.

> **Tip:** write "levels counted from 0 at the root" in your answer once. Then all your numbers are consistent and cannot be marked wrong.`,
      },
    ],
    diagrams: [
      {
        id: "tree-terminology",
        caption: "Tree terminology: one tree, every term",
        explanation: "This one diagram carries every term asked in 2–4 mark questions. In the exam, draw a tree with at least one node of degree 3 and one chain three levels deep, so that degree, siblings and height can all be pointed out.",
        labels: [
          { label: "Root (A)", meaning: "Only node with no parent; level 0." },
          { label: "Parent of E, F", meaning: "B has an edge down to E and to F." },
          { label: "Siblings", meaning: "B, C, D share parent A." },
          { label: "Leaf", meaning: "C, F, G, H have no children." },
          { label: "Subtree rooted at B", meaning: "B plus all its descendants (E, F, H)." },
          { label: "Height = 3", meaning: "Edges on the longest root-to-leaf path A→B→E→H." },
        ],
      },
    ],
    example: {
      title: "Your computer's folders",
      markdown: `Think of **C:** as the **root**. **Users** and **Windows** are its **children**, and they are **siblings** of each other. **Users → You → Documents → notes.pdf** is a path. *notes.pdf* is a **leaf** because a file cannot contain anything. The **depth** of notes.pdf is the number of folders you open to reach it. Copying the whole *Documents* folder copies a **subtree**.`,
    },
    examQuestions: [
      {
        kind: "definition",
        marks: 2,
        question: "Define: (i) Degree of a tree (ii) Leaf node.",
        answer: "**(i) Degree of a tree:** the maximum degree (number of children) of any node in the tree.\n\n**(ii) Leaf node:** a node that has no children, i.e. its degree is 0. Also called a terminal node.",
      },
      {
        kind: "short",
        marks: 4,
        question: "Differentiate between the depth and the height of a node with an example.",
        answer: "| Depth of a node | Height of a node |\n|---|---|\n| Edges from the **root down to** the node | Edges on the longest path from the node **down to a leaf** |\n| Measured top-down | Measured bottom-up |\n| Root has depth 0 | Every leaf has height 0 |\n\n**Example** (tree in the diagram): node **B** has depth 1 (A→B) and height 2 (B→E→H). The tree height is 3.",
      },
      {
        kind: "diagram",
        marks: 6,
        question: "Explain the basic terminology of trees with a suitable diagram.",
        answer: "**Tree:** a finite set of nodes with one designated root; the remaining nodes are partitioned into disjoint subtrees.\n\n[[diagram:tree-terminology|Draw this tree and label it]]\n\nThen define, pointing at the diagram:\n1. **Root:** A, the only node without a parent.\n2. **Edge:** a link from a parent to a child, e.g. A–B.\n3. **Parent/child:** B is the parent of E and F.\n4. **Siblings:** B, C and D.\n5. **Leaf:** C, F, G and H. **Internal node:** A, B, D and E.\n6. **Degree:** deg(A) = 3, so the degree of the tree is 3.\n7. **Level:** A is at 0, B/C/D at 1, E/F/G at 2, H at 3.\n8. **Height of tree:** 3 (A→B→E→H).\n9. **Subtree:** B with E, F and H.",
        simplified: "Draw one tree, then name each part on it. Root is the top, leaves are the bottom ends, siblings share a parent, and height is the longest top-to-bottom path counted in edges.",
      },
    ],
    revision: {
      points: [
        "Tree with **n nodes has n − 1 edges**; exactly one path from root to any node.",
        "**Root** has no parent; **leaf** has no children.",
        "Degree of tree = **max** node degree (not the sum).",
        "Depth is top-down from the root; height is bottom-up to the deepest leaf.",
        "Height of tree = height of root = depth of deepest leaf.",
      ],
      keyTerms: ["Root", "Leaf", "Siblings", "Degree", "Level", "Height", "Subtree", "Forest"],
      memoryTricks: [
        "**D**epth goes **D**own from the root; **H**eight goes **H**igher from the leaves.",
        "A **leaf** has nothing growing out of it, so its degree is 0.",
      ],
      commonMistakes: [
        "Writing the degree of a tree as the **total** number of edges. It is the **maximum** number of children of any one node.",
        "Counting **nodes** instead of **edges** for height. Height counts edges, unless you clearly state otherwise.",
        "Mixing level-0 and level-1 conventions in the same answer.",
      ],
      summary: "A tree is a hierarchy with one root and no cycles. Learn the terms from one labelled diagram, then use it to answer every terminology question.",
    },
    quiz: [
      { id: "q1", prompt: "A node with no children is called a:", options: ["Root", "Leaf", "Sibling", "Ancestor"], correctIndex: 1, explanation: "A leaf (terminal node) has zero children by definition." },
      { id: "q2", prompt: "The height of a tree equals:", options: ["The number of nodes in the tree", "The depth of the root", "The height of the root node (longest path to a leaf)", "The degree of the root"], correctIndex: 2, explanation: "Tree height = height of the root = length of the longest root-to-leaf path." },
      { id: "q3", prompt: "Two nodes that share the same parent are called:", options: ["Ancestors", "Descendants", "Siblings", "Forests"], correctIndex: 2, explanation: "Siblings are child nodes of the same parent node." },
      { id: "q4", type: "fill", prompt: "A tree with 12 nodes has ____ edges.", answers: ["11", "eleven"], explanation: "Every node except the root has exactly one incoming edge, so edges = n − 1 = 11." },
      { id: "q5", type: "truefalse", prompt: "The degree of a tree is the sum of the degrees of all its nodes.", correctIndex: 1, explanation: "False. It is the **maximum** degree of any single node." },
      { id: "q6", type: "mcq", diagram: "tree-terminology", prompt: "In the diagram, what is the height of node B?", options: ["1", "2", "3", "0"], correctIndex: 1, explanation: "Longest downward path from B is B → E → H: 2 edges." },
      { id: "q7", type: "short", prompt: "In one or two lines, what is a forest?", modelAnswer: "A forest is a collection of disjoint trees. Deleting the root of a tree turns its subtrees into a forest.", explanation: "Remember the link between a forest and deleting a root. Examiners like it." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Define the following terms with respect to trees: Root, Leaf, Sibling, Degree, Height.", marks: "4" },
      { label: "PRACTICE QUESTION", question: "Draw a tree with 7 nodes and label its root, leaves, and one subtree. State its height.", marks: "4" },
    ],
  },

  "ads-u1-t2": {
    diagrams: [{ id: "tree-array-rep", caption: "Sequential (array) representation" }, { id: "tree-linked-rep", caption: "Linked representation" }],
    notesMarkdown: `# Representation Using Sequential and Linked Organization

## Sequential (array) representation
Store the tree in an array using index arithmetic — works cleanly for **complete** binary trees.
For a node at index \`i\` (0-indexed):
- Left child → \`2i + 1\`
- Right child → \`2i + 2\`
- Parent → \`floor((i - 1) / 2)\`

\`\`\`
Tree:        A              Array index:  0:A 1:B 2:C 3:D 4:E
           /   \\
          B     C
         / \\
        D   E
\`\`\`
**Advantage:** no pointers needed, cache-friendly, simple math to find relatives.
**Disadvantage:** wastes huge space for a skewed (unbalanced) tree — a tree of height h that's mostly empty still reserves array slots up to 2^(h+1) − 1.

## Linked representation
Each node is a separate object: \`data\`, \`left pointer\`, \`right pointer\` (sometimes also a \`parent\` pointer).
**Advantage:** memory used exactly as needed, works for any shape of tree, easy insertion/deletion.
**Disadvantage:** extra memory per node for pointers; no direct index-based access.

## Exam angle (4 marks)
State both representations, give one diagram each, and give one advantage + one disadvantage per method — examiners specifically reward the **comparison**.`,
    quiz: [
      { id: "q1", prompt: "In the array (sequential) representation, the left child of node at index i is at:", options: ["2i", "2i + 1", "2i + 2", "i/2"], correctIndex: 1, explanation: "Left child index = 2i + 1 in 0-indexed array representation." },
      { id: "q2", prompt: "Sequential representation is most space-efficient for:", options: ["A skewed tree", "A complete binary tree", "An empty tree", "A graph"], correctIndex: 1, explanation: "Complete binary trees fill the array with minimal wasted slots." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Explain sequential and linked representation of binary trees with examples.", marks: "4" },
    ],
  },

  "ads-u1-t3": {
    intro: "A **binary tree** limits every node to at most **two** children, left and right. That limit makes binary trees easy to store and analyse, and their counting properties are frequent 4–6 mark questions.",
    objectives: [
      "Define binary, full (strict), complete, perfect and skewed binary trees",
      "State and use the formulas for maximum nodes at a level and in a tree of height h",
      "Use the relation **n₀ = n₂ + 1** between leaves and degree-2 nodes",
      "Explain why balanced trees give O(log n) operations",
    ],
    difficulty: "Medium",
    minutes: 30,
    concept: {
      what: "A **binary tree** is either empty, or a root node with a **left subtree** and a **right subtree**, each of which is itself a binary tree. Left and right are different positions, so a tree with only a left child differs from one with only a right child.",
      why: "With at most two branches, each comparison can throw away half of the remaining data, which is the idea behind BSTs, heaps and AVL trees. The node-count formulas tell you how **tall** a tree must be for *n* nodes, and height decides speed.",
      how: "Level *i* can hold at most twice as many nodes as level *i − 1*, so the counts grow as **1, 2, 4, 8, … = 2ⁱ**. Adding up the levels gives the maximum node count. The shape names (full, complete, perfect, skewed) say how evenly those slots are filled.",
      where: "Binary search trees, heaps (priority queues), expression trees in compilers, Huffman coding trees and decision trees.",
    },
    sections: [
      {
        title: "Types of binary trees",
        markdown: `| Type | Rule | Quick test |
|---|---|---|
| **Full / strict** | Every node has **0 or 2** children | No node has exactly one child |
| **Complete** | All levels full **except possibly the last**, and the last level is filled **from the left** | No gaps when read level by level, left to right |
| **Perfect** | All internal nodes have 2 children **and** all leaves are on the same level | Node count is exactly 2ʰ⁺¹ − 1 |
| **Skewed** | Every node has **at most one** child (left-skewed or right-skewed) | Looks like a linked list; height = n − 1 |

A perfect tree is always both full and complete. A complete tree need not be full, and a full tree need not be complete.`,
      },
      {
        title: "Numeric properties (levels counted from 0)",
        markdown: `1. Maximum nodes at level *i* = **2ⁱ**
2. Maximum nodes in a binary tree of height *h* = **2ʰ⁺¹ − 1**
3. Minimum nodes in a binary tree of height *h* = **h + 1** (a skewed tree)
4. Any tree with *n* nodes has **n − 1 edges**
5. If **n₀** = number of leaves and **n₂** = number of nodes with two children, then **n₀ = n₂ + 1**. This holds for every non-empty binary tree.
6. Minimum possible height for *n* nodes = **⌈log₂(n + 1)⌉ − 1**

> **Why n₀ = n₂ + 1:** count edges two ways. Edges = n − 1 = (n₀ + n₁ + n₂) − 1, and edges = n₁ + 2·n₂ (each node's children). Equate them: n₀ = n₂ + 1.`,
      },
      {
        title: "Why height matters",
        markdown: `- A **balanced** tree with *n* nodes has height ≈ log₂ n, so search takes **O(log n)**.
- A **skewed** tree with *n* nodes has height n − 1, so search takes **O(n)**, no better than a list.
- AVL, red-black and splay trees (Unit IV) exist to keep the height close to log n.`,
      },
    ],
    diagrams: [
      {
        id: "binary-tree-types",
        caption: "Full, complete, perfect and skewed binary trees",
        explanation: "Each example is chosen to be **only** that type where possible. The full tree is not complete (node 2 has no children while 3 does). The complete tree is not full (node 3 has a single child).",
      },
    ],
    example: {
      title: "A knock-out tournament",
      markdown: "A tournament with 8 players is a **perfect binary tree** of height 3 when drawn as a bracket. It has 8 leaves (players), 7 matches (internal nodes, each with 2 children) and 15 nodes in total, which is 2³⁺¹ − 1. Leaves = matches + 1 is exactly **n₀ = n₂ + 1**.",
    },
    examQuestions: [
      {
        kind: "short",
        marks: 4,
        question: "State any four properties of a binary tree.",
        answer: "1. Maximum number of nodes at level *i* is **2ⁱ** (root at level 0).\n2. Maximum number of nodes in a binary tree of height *h* is **2ʰ⁺¹ − 1**.\n3. A binary tree with *n* nodes has exactly **n − 1** edges.\n4. For any non-empty binary tree, **n₀ = n₂ + 1** (leaves = nodes with two children + 1).\n5. Minimum height of a binary tree with *n* nodes is **⌈log₂(n + 1)⌉ − 1**.",
      },
      {
        kind: "diagram",
        marks: 6,
        question: "Differentiate between full, complete and skewed binary trees with diagrams.",
        answer: "[[diagram:binary-tree-types]]\n\n| Point | Full | Complete | Skewed |\n|---|---|---|---|\n| Children per node | 0 or 2 | 0, 1 or 2 | 0 or 1 |\n| Filling rule | none | level by level, left to right | single chain |\n| Height for n nodes | ≥ log₂ n | ⌊log₂ n⌋ (minimum) | n − 1 (maximum) |\n| Array storage | may waste space | no wasted slots | wastes the most space |\n| Use | expression trees | heaps | worst case of a BST |",
      },
    ],
    revision: {
      points: [
        "Level i holds at most **2ⁱ** nodes; height h holds at most **2ʰ⁺¹ − 1**.",
        "**n₀ = n₂ + 1** for every binary tree.",
        "Complete = filled level by level, left to right, so it stores in an array with no gaps.",
        "Skewed tree height = n − 1, which makes search O(n).",
      ],
      keyTerms: ["Full", "Complete", "Perfect", "Skewed", "n₀ = n₂ + 1", "2ʰ⁺¹ − 1"],
      memoryTricks: ["**Full = 0 or 2** (never 1). **Complete = no gaps from the left.** **Perfect = full + complete**, a perfect triangle."],
      commonMistakes: [
        "Saying every complete tree is full. A complete tree may have one node with a single left child.",
        "Using 2ʰ − 1 for the maximum nodes when levels start at 0. With the root at level 0 it is **2ʰ⁺¹ − 1**.",
      ],
      summary: "Binary trees allow at most two children. Their shape (full, complete, perfect, skewed) decides their height, and height decides speed.",
    },
    quiz: [
      { id: "q1", prompt: "Maximum number of nodes in a binary tree of height h is:", options: ["2h", "2^h − 1", "2^(h+1) − 1", "h^2"], correctIndex: 2, explanation: "A perfectly filled tree of height h has 2^(h+1) − 1 nodes." },
      { id: "q2", prompt: "A tree where every node has 0 or 2 children (never 1) is called:", options: ["Complete", "Full", "Perfect", "Skewed"], correctIndex: 1, explanation: "That's the definition of a full binary tree." },
      { id: "q3", type: "fill", prompt: "A binary tree has 9 nodes with two children. It has ____ leaves.", answers: ["10", "ten"], explanation: "n₀ = n₂ + 1 = 9 + 1 = 10." },
      { id: "q4", type: "truefalse", prompt: "Every complete binary tree is also a full binary tree.", correctIndex: 1, explanation: "False. The last level of a complete tree can leave a node with only a left child, so the tree isn't full." },
      { id: "q5", diagram: "binary-tree-types", prompt: "Which tree in the diagram has the greatest height for its number of nodes?", options: ["Full", "Complete", "Perfect", "Right-skewed"], correctIndex: 3, explanation: "The skewed tree has 4 nodes and height 3 = n − 1, the maximum possible." },
    ],
    pyqs: [{ label: "EXPECTED QUESTION", question: "State and explain any four properties of binary trees.", marks: "4" }],
  },

  "ads-u1-t4": {
    diagrams: [{ id: "general-to-binary", caption: "Left-child right-sibling conversion" }],
    notesMarkdown: `# Converting a General Tree to a Binary Tree

## The problem
A general tree lets a node have *any* number of children. A binary tree lets each node have at most 2 (left, right). We need a standard way to represent one as the other without losing information.

## The method: Left-Child Right-Sibling (LCRS)
For every node:
- **Left pointer** → its **first child** in the general tree.
- **Right pointer** → its **next sibling** (the next child of the *same parent*).

\`\`\`
General tree:            A
                      / | \\
                     B  C  D
                    /|
                   E F

Binary form:             A
                        /
                       B ---- C ---- D
                      /
                     E ---- F
                 (left = first child, right = sibling)
\`\`\`
Read it as: A's left = B (first child), A's right = nothing (A has no sibling). B's left = E (B's first child), B's right = C (B's sibling). And so on.

## Why it's useful
This single trick means every algorithm you already know for binary trees (traversals, storage, search) can be reused for general trees — you don't need a separate algorithm family for n-ary trees.

## Exam angle (4 marks)
Draw a general tree with at least one node having 3+ children, then convert it step by step using left-child/right-sibling, explaining each pointer assignment.`,
    quiz: [
      { id: "q1", prompt: "In the left-child right-sibling conversion, the right pointer of a node points to its:", options: ["Parent", "First child", "Next sibling", "Last child"], correctIndex: 2, explanation: "Right pointer links to the next sibling under the same parent." },
      { id: "q2", prompt: "The left pointer of a node after conversion points to its:", options: ["First child", "Parent", "Previous sibling", "Root"], correctIndex: 0, explanation: "Left pointer links to the node's first child in the original tree." },
    ],
    pyqs: [
      { label: "PRACTICE QUESTION", question: "Convert a general tree (root with 4 children, one of which has 2 children of its own) into its binary tree form.", marks: "4" },
    ],
  },

  "ads-u1-t5": {
    intro: "**Traversal** means visiting every node of a tree **exactly once** in a fixed order. SPPU papers ask traversals in three forms: write the four orders, write the (often **non-recursive**) algorithm, and **construct a tree from two traversals**.",
    objectives: [
      "Write preorder, inorder, postorder and level-order sequences for any binary tree",
      "Write recursive and non-recursive (stack-based) traversal algorithms",
      "Construct a unique binary tree from inorder + preorder (or inorder + postorder)",
      "Relate DFS orders to a stack and BFS order to a queue",
    ],
    difficulty: "Medium",
    minutes: 45,
    concept: {
      what: "There are three **depth-first** orders and one **breadth-first** order. In depth-first orders the names say **when the root is visited**: **pre**order (root first), **in**order (root in the middle), **post**order (root last). **Level order** visits level by level, left to right.",
      why: "Every tree operation (printing, copying, deleting, evaluating an expression, searching) has to reach all the nodes in some sensible order. Inorder of a **BST** gives sorted output. Postorder deletes children before their parent. Preorder copies the parent before the children.",
      how: "Depth-first traversals use **recursion**, or an explicit **stack** to remember where to come back to. Level order uses a **queue**, so nodes come out in the order they were discovered.",
      where: "Expression evaluation (postorder), printing a BST in sorted order (inorder), saving a tree to a file (preorder), finding the shortest number of steps (level order), and freeing memory (postorder).",
    },
    sections: [
      {
        title: "The three recursive algorithms",
        markdown: "```\npreorder(T):  if T ≠ NULL: visit(T); preorder(T→left); preorder(T→right)\ninorder(T):   if T ≠ NULL: inorder(T→left); visit(T); inorder(T→right)\npostorder(T): if T ≠ NULL: postorder(T→left); postorder(T→right); visit(T)\n```\nEach visits every node once: **O(n) time**, and **O(h) extra space** for the recursion stack (h = height).",
      },
      {
        title: "Non-recursive inorder (one stack)",
        markdown: "```\ninorder_iter(root):\n    stack S = empty; curr = root\n    while curr ≠ NULL or S not empty:\n        while curr ≠ NULL:          // go as far left as possible\n            push(S, curr); curr = curr→left\n        curr = pop(S)\n        visit(curr)\n        curr = curr→right           // then handle the right subtree\n```",
      },
      {
        title: "Non-recursive postorder (two stacks), asked in SPPU in-sem papers",
        markdown: "```\npostorder_iter(root):\n    if root = NULL: return\n    push(S1, root)\n    while S1 not empty:\n        n = pop(S1); push(S2, n)\n        if n→left  ≠ NULL: push(S1, n→left)\n        if n→right ≠ NULL: push(S1, n→right)\n    while S2 not empty:\n        visit(pop(S2))\n```\n**Why it works:** S1 produces nodes in the order *root, right, left*. Pushing them onto S2 reverses that to *left, right, root*, which is postorder.",
      },
      {
        title: "Level order (BFS) with a queue",
        markdown: "```\nlevel_order(root):\n    if root = NULL: return\n    enqueue(Q, root)\n    while Q not empty:\n        n = dequeue(Q); visit(n)\n        if n→left  ≠ NULL: enqueue(Q, n→left)\n        if n→right ≠ NULL: enqueue(Q, n→right)\n```",
      },
      {
        title: "Constructing a tree from two traversals",
        markdown: `**Rule:** preorder (or postorder) tells you the **root**. Inorder tells you **which nodes are left and right** of that root. Repeat on each side.

Example: Preorder **A B D E C F**, Inorder **D B E A C F**

1. Preorder starts with **A**, so A is the root. In inorder, *D B E* is left of A and *C F* is right of A.
2. Left part: the next preorder symbol is **B**, so B is the root of the left subtree. In inorder *D B E*, D is left of B and E is right of B.
3. Right part: preorder gives **C**. In inorder *C F*, nothing is left of C and F is right of C.
4. Result: A(B(D, E), C(–, F)).

> Preorder + postorder alone does **not** give a unique binary tree in general. It does for a **full** binary tree. You always need inorder to separate left from right.`,
      },
    ],
    diagrams: [
      {
        id: "tree-traversals",
        caption: "All four traversal orders on one tree",
        explanation: "Trace each order with your finger. Preorder prints a node the first time you reach it. Inorder prints it when you come back from its left subtree. Postorder prints it when you leave it for the last time.",
      },
      {
        id: "expression-tree",
        caption: "Unit I case study: expression tree",
        explanation: "An expression tree stores operators in internal nodes and operands in leaves. Postorder gives postfix notation, which is evaluated with a stack. This is the syllabus case study for Unit I.",
      },
    ],
    example: {
      title: "Reading a book's table of contents",
      markdown: "A book is a tree: **Book → Chapters → Sections**. Reading the table of contents top to bottom is **preorder**, because each chapter title comes before its sections. Calculating each chapter's page count from its sections is **postorder**, because you need the children's totals before the parent's.",
    },
    examQuestions: [
      {
        kind: "short",
        marks: 4,
        question: "Give the preorder, inorder, postorder and level-order traversals of the tree in the diagram.",
        answer: "[[diagram:tree-traversals]]\n\n- **Preorder (Root L R):** A B D E C F G\n- **Inorder (L Root R):** D B E A F C G\n- **Postorder (L R Root):** D E B F G C A\n- **Level order:** A B C D E F G",
      },
      {
        kind: "long",
        marks: 6,
        question: "Write an algorithm for non-recursive postorder traversal of a binary tree and explain with an example.",
        answer: "**Idea:** use two stacks. S1 produces nodes in *root–right–left* order. S2 reverses this into *left–right–root* (postorder).\n\n```\npostorder_iter(root):\n    if root = NULL: return\n    push(S1, root)\n    while S1 not empty:\n        n = pop(S1); push(S2, n)\n        if n→left  ≠ NULL: push(S1, n→left)\n        if n→right ≠ NULL: push(S1, n→right)\n    while S2 not empty:\n        print(pop(S2))\n```\n\n**Example** (tree A(B(D,E), C(F,G))):\n\n| Step | Pop from S1 | S2 (bottom → top) |\n|---|---|---|\n| 1 | A | A |\n| 2 | C | A C |\n| 3 | G | A C G |\n| 4 | F | A C G F |\n| 5 | B | A C G F B |\n| 6 | E | A C G F B E |\n| 7 | D | A C G F B E D |\n\nPopping S2 prints **D E B F G C A**, which is the postorder.\n\n**Complexity:** O(n) time, O(n) extra space.",
        simplified: "Collect the nodes as root, right, left, then print the list backwards. Backwards gives left, right, root, which is postorder.",
      },
      {
        kind: "long",
        marks: 6,
        question: "Construct the binary tree whose preorder is A B D E C F and inorder is D B E A C F. Write its postorder.",
        answer: "1. Root = first symbol of preorder = **A**. Inorder splits into left {D, B, E} and right {C, F}.\n2. Left subtree: next in preorder is **B**. Inorder D | B | E gives D as the left child of B and E as the right child.\n3. Right subtree: next in preorder is **C**. Inorder C | F gives no left child and F as the right child.\n\nTree: **A(B(D, E), C(–, F))**\n\nPostorder: **D E B F C A**",
      },
    ],
    revision: {
      points: [
        "Pre / In / Post = **where the root is visited** (first, middle, last).",
        "DFS orders → **stack** (or recursion); level order → **queue**.",
        "Inorder of a BST = **sorted order**.",
        "To rebuild a tree you need **inorder + one of (pre, post)**.",
        "All traversals: O(n) time.",
      ],
      keyTerms: ["Preorder", "Inorder", "Postorder", "Level order", "Stack", "Queue", "Expression tree"],
      memoryTricks: ["Write the root's position in the name: **PRE** = Root–L–R, **IN** = L–Root–R, **POST** = L–R–Root. Left always comes before right."],
      commonMistakes: [
        "Visiting right before left in any of the standard orders.",
        "Using a stack for level order. Level order needs a queue.",
        "Trying to build a unique tree from preorder + postorder only.",
      ],
      summary: "Four orders, one tree: practise until you can write all four for a 7-node tree in under a minute.",
    },
    quiz: [
      { id: "q1", prompt: "Inorder traversal of a Binary Search Tree always produces:", options: ["Random order", "Sorted (ascending) order", "Reverse sorted order", "Level order"], correctIndex: 1, explanation: "Inorder = Left, Root, Right — which visits BST keys in ascending order." },
      { id: "q2", prompt: "Level-order (BFS) traversal is implemented using a:", options: ["Stack", "Queue", "Recursion only", "Hash table"], correctIndex: 1, explanation: "BFS processes nodes level by level using a FIFO queue." },
      { id: "q3", diagram: "tree-traversals", prompt: "What is the postorder traversal of this tree?", options: ["D E B F G C A", "A B D E C F G", "D B E A F C G", "D E F G B C A"], correctIndex: 0, explanation: "Left subtree (D E B), right subtree (F G C), then root A." },
      { id: "q4", type: "fill", prompt: "Preorder is A B C and inorder is B A C. The root's right child is ____.", answers: ["C"], explanation: "A is the root (first in preorder). In inorder, C is right of A." },
      { id: "q5", type: "truefalse", prompt: "Preorder and postorder together always determine a unique binary tree.", correctIndex: 1, explanation: "False in general. Without inorder, a node with one child could be a left or a right child." },
      { id: "q6", type: "short", prompt: "Why does a postorder traversal suit deleting a whole tree?", modelAnswer: "Postorder visits both children before the parent. Each node is freed only after its subtrees are freed, so no pointer is lost.", explanation: "This is also why postorder evaluates expression trees: operands come before their operator." },
    ],
    pyqs: [{ label: "EXPECTED QUESTION", question: "Write the preorder, inorder, postorder, and BFS traversal for a given binary tree.", marks: "6" }],
  },

  "ads-u1-t6": {
    diagrams: [{ id: "bst-search", caption: "Searching a BST" }],
    notesMarkdown: `# Binary Search Tree (BST) and BST Operations

## BST property
For every node: all keys in its **left subtree < node's key**, and all keys in its **right subtree > node's key**. This must hold recursively at every node, not just the root.

\`\`\`
        50
       /  \\
     30    70
    /  \\   /  \\
  20   40 60   80
\`\`\`

## Search — O(h), h = height
Compare target with current node; go left if smaller, right if larger, repeat. Stop at null (not found) or match.

## Insertion — O(h)
Search for the key's correct position (it will always land as a new leaf) and attach it there.

## Deletion — O(h), three cases
1. **Node is a leaf:** just remove it.
2. **Node has one child:** replace the node with its child.
3. **Node has two children:** replace the node's value with its **inorder successor** (smallest value in right subtree) or **inorder predecessor** (largest value in left subtree), then delete that successor/predecessor node (which now has at most one child, reducing to case 1 or 2).

## Complexity note
All operations are O(h). For a balanced tree h ≈ log₂(n) → fast. For a skewed BST (inserted in sorted order) h = n → degrades to O(n), same as a linked list. This is exactly why Units IV and V introduce self-balancing trees.

## Exam angle (6 marks)
"Construct a BST by inserting the following keys, then delete a given key showing all three deletion cases" is extremely common — practice the two-children deletion case carefully, it's where most marks are lost.`,
    quiz: [
      { id: "q1", prompt: "In a BST, for any node, the right subtree contains keys that are:", options: ["Smaller than the node", "Larger than the node", "Equal to the node", "Unordered"], correctIndex: 1, explanation: "BST property: right subtree keys > node's key." },
      { id: "q2", prompt: "When deleting a BST node with two children, you replace its value with:", options: ["Its parent's value", "The root's value", "Its inorder successor or predecessor", "Any leaf value"], correctIndex: 2, explanation: "The inorder successor/predecessor preserves the BST property after deletion." },
      { id: "q3", prompt: "Search, insert, and delete in a BST all take time proportional to:", options: ["The number of nodes, n", "The height of the tree, h", "A constant, O(1)", "n log n"], correctIndex: 1, explanation: "All three operations walk a single root-to-leaf path, so cost = O(h)." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Construct a BST for a given sequence of keys and show the tree after deleting a node with two children.", marks: "6" },
    ],
  },

  "ads-u1-t7": {
    diagrams: [{ id: "threaded-bst", caption: "Inorder threaded BST" }],
    notesMarkdown: `# Threaded Binary Search Tree — Concepts and Threads

## The problem being solved
In a binary tree with \`n\` nodes, there are \`2n\` child pointers total but only \`n − 1\` are actually used to link nodes — that leaves **n + 1 null pointers wasted**. Also, traversing a plain BST needs either recursion or an explicit stack — extra memory.

## The idea: threading
Replace those wasted **null** pointers with useful links:
- A null **right** pointer → made to point to the node's **inorder successor** (a "right thread")
- A null **left** pointer → made to point to the node's **inorder predecessor** (a "left thread")

Because a pointer could now mean either "real child" or "thread", every node needs **two boolean tags** (\`lbit\`, \`rbit\`) saying whether its left/right pointer is a real link or a thread.

\`\`\`
        20
       /  \\
     10    30
         (threads shown as dashed)
10.right -- thread --> 20   (10's inorder successor is 20)
30.left  -- thread --> 20   (30's inorder predecessor is 20)
\`\`\`

## Why it matters
With threads in place, you can walk the entire tree **inorder without recursion or a stack** — a thread directly hands you the next node. This is the main motivation: O(1) extra space traversal.

## Types
- **Single threaded:** only right nulls are threaded.
- **Double threaded (fully threaded):** both left and right nulls are threaded — this is the common "inorder threaded binary search tree" from your syllabus.

## Exam angle (4 marks)
Define threading, explain why it's needed (wasted null pointers), and draw a small BST showing both real pointers and thread pointers distinctly (solid vs dashed arrows).`,
    quiz: [
      { id: "q1", prompt: "In an inorder threaded BST, a null right pointer is replaced with a pointer to the node's:", options: ["Parent", "Inorder successor", "Inorder predecessor", "Root"], correctIndex: 1, explanation: "Right threads point to the inorder successor, enabling traversal without a stack." },
      { id: "q2", prompt: "Why are extra boolean tags needed per node in a threaded BST?", options: ["To store the key twice", "To distinguish a real child link from a thread", "To count the tree's height", "To mark the root"], correctIndex: 1, explanation: "A tag per pointer tells you whether it's a genuine child link or a thread." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Explain the concept of threaded binary trees. Why are they needed?", marks: "4" },
    ],
  },

  "ads-u1-t8": {
    diagrams: [{ id: "threaded-bst", caption: "Threads before insertion/deletion" }],
    notesMarkdown: `# Insertion and Deletion in Inorder Threaded BST

## Insertion — the extra step beyond a normal BST
A normal BST insertion just attaches a new leaf. In a threaded BST, you must **also fix the threads**, because the new node is slipping into the inorder sequence between two existing nodes.

**Inserting as a right child** of node P (P had no real right child, i.e. P.right was a thread to P's old inorder successor S):
1. New node N's right pointer becomes a **thread to S** (N inherits P's old successor thread).
2. New node N's left pointer becomes a **thread back to P** (its new inorder predecessor).
3. P's right pointer now becomes a **real link to N** (no longer a thread).

Inserting as a left child is the mirror image.

## Deletion — more delicate than normal BST deletion
When you remove a node, any thread that was pointing **at** it must be redirected to point to whatever that node's inorder neighbor becomes next. Concretely:
- If the deleted node had a thread on one side (i.e., it was a "boundary" node in the inorder sequence on that side), the **neighboring node's thread must be updated** to skip over the deleted node.
- If the deleted node has two children, you still use the inorder successor/predecessor swap-and-delete method from a normal BST — but every thread touching the deleted node must be relinked first.

## Exam angle (6 marks)
These are usually asked as "show step by step how inserting/deleting key X affects the threads" on a small given tree — draw the *before* and *after* tree with threads marked, don't just describe it in words.`,
    quiz: [
      { id: "q1", prompt: "When inserting a node into a threaded BST, besides normal BST insertion, you must additionally:", options: ["Rebalance the whole tree", "Update the affected thread pointers", "Recolor nodes", "Re-hash all keys"], correctIndex: 1, explanation: "Threaded BSTs require updating threads so the inorder sequence remains traversable without a stack." },
      { id: "q2", prompt: "Deleting a node in a threaded BST is trickier than in a plain BST mainly because:", options: ["Keys must stay sorted", "Threads pointing to/from the deleted node must be redirected", "Height must stay balanced", "Duplicate keys are allowed"], correctIndex: 1, explanation: "Any thread referencing the deleted node needs to be relinked to preserve correct inorder traversal." },
    ],
    pyqs: [
      { label: "PRACTICE QUESTION", question: "Given a small inorder threaded BST, show the tree after inserting a new key, clearly marking all threads.", marks: "6" },
    ],
  },

  "ads-u1-t9": {
    diagrams: [{ id: "threaded-bst", caption: "Follow threads for inorder traversal" }],
    notesMarkdown: `# Inorder Traversal of an Inorder Threaded BST

## The payoff of threading
This is where threading pays off: you can traverse the entire tree in sorted (inorder) order **without recursion and without a stack** — O(1) extra space, versus O(h) for a normal stack-based traversal.

## Algorithm
1. Find the **leftmost node** of the tree — that's always the first node in inorder sequence. (Just keep following real left-child links until one doesn't exist.)
2. Visit it.
3. To move to the next node:
   - If its **right pointer is a thread** → follow it directly; that thread *is* the inorder successor.
   - If its **right pointer is a real child link** → go right once, then keep following **real left-child** links as far as possible (find the leftmost node of that right subtree).
4. Repeat step 3 until you've used a thread that leads nowhere (end of traversal).

## Pseudocode
\`\`\`
inorder_threaded(root):
    curr = leftmost(root)
    while curr is not null:
        visit(curr)
        if curr.rbit == THREAD:
            curr = curr.right
        else:
            curr = leftmost(curr.right)
\`\`\`

## Why this is the exam's favorite threading question
It directly demonstrates the entire point of threading — most "write an algorithm" questions on this topic ask for exactly this traversal, then ask you to trace it on a given tree.

## Exam angle (6–8 marks)
Write the pseudocode above, then **trace it step-by-step** on a sample threaded tree, listing the order nodes are visited and which threads were used at each step.`,
    quiz: [
      { id: "q1", prompt: "Inorder traversal of a threaded BST starts at the:", options: ["Root", "Rightmost node", "Leftmost node", "Any leaf"], correctIndex: 2, explanation: "The leftmost node is always the first node in inorder sequence." },
      { id: "q2", prompt: "The main advantage of threaded-tree inorder traversal over the normal stack-based method is:", options: ["It's recursive", "It uses O(1) extra space", "It only works on balanced trees", "It visits nodes in preorder"], correctIndex: 1, explanation: "No stack or recursion is needed — threads directly lead to the next node." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Write an algorithm for inorder traversal of a threaded binary search tree without using a stack.", marks: "6" },
    ],
  },

  "ads-u2-t1": {
    intro: "A **graph** is the most general way to model **relationships**: who is connected to whom, and at what cost. Trees are a special case of graphs. Unit II rests on the terms in this lesson.",
    objectives: [
      "Define a graph G = (V, E) and its directed, undirected and weighted variants",
      "Define degree (in/out), path, cycle, connected, complete graph and subgraph",
      "Differentiate between a tree and a graph",
      "Use the handshake property: sum of degrees = 2|E|",
    ],
    difficulty: "Easy",
    minutes: 30,
    concept: {
      what: "A **graph** G = (V, E) is a set of **vertices** V together with a set of **edges** E, where each edge joins a pair of vertices. Unlike a tree, a graph has **no root**, can contain **cycles**, and can have any number of paths between two vertices.",
      why: "Many problems are about connections rather than hierarchy: roads between cities, links between web pages, friendships, network cables, task dependencies. Graph algorithms such as BFS, DFS, MST and shortest path answer questions like *can I reach X?*, *cheapest way to connect everything?* and *fastest route?*",
      how: "Draw vertices as circles and edges as lines. Add **arrows** if the relation is one-way (directed), and **numbers** if each connection has a cost (weighted). The computer stores the graph as an adjacency matrix or adjacency list (next topic).",
      where: "Google Maps routes, airline networks (this unit's case study), social networks, computer networks, course prerequisites and dependency resolution in build tools.",
      terminology: [
        { term: "Vertex (node)", definition: "An object in the graph, e.g. a city." },
        { term: "Edge", definition: "A connection between two vertices, e.g. a road." },
        { term: "Adjacent", definition: "Two vertices are adjacent if an edge joins them." },
        { term: "Weight", definition: "A cost/distance/time attached to an edge." },
      ],
    },
    definitions: [
      { term: "Undirected graph", definition: "Edges have no direction: edge (u, v) is the same as (v, u)." },
      { term: "Directed graph (digraph)", definition: "Every edge has a direction: ⟨u, v⟩ ≠ ⟨v, u⟩." },
      { term: "Weighted graph", definition: "Each edge carries a numeric weight (cost)." },
      { term: "Degree", definition: "Number of edges incident on a vertex. In a digraph: **in-degree** (edges coming in) and **out-degree** (edges going out)." },
      { term: "Path", definition: "A sequence of vertices where each consecutive pair is joined by an edge." },
      { term: "Cycle", definition: "A path that starts and ends at the same vertex (with at least one edge, no repeated edge)." },
      { term: "Connected graph", definition: "An undirected graph with a path between **every pair** of vertices." },
      { term: "Complete graph", definition: "Every pair of distinct vertices is joined by an edge. Kₙ has **n(n − 1)/2** edges." },
      { term: "Subgraph", definition: "G′ = (V′, E′) with V′ ⊆ V and E′ ⊆ E, where every edge of E′ joins vertices in V′." },
      { term: "Simple graph", definition: "No self-loops and no parallel (multiple) edges." },
    ],
    sections: [
      {
        title: "Degree and the handshake property",
        markdown: `In the undirected graph in the diagram: deg(A) = 2, deg(B) = 2, deg(C) = 3, deg(D) = 1.

Sum of degrees = 2 + 2 + 3 + 1 = **8 = 2 × 4 edges**.

**Handshake property:** in any undirected graph, Σ deg(v) = 2|E|, because each edge adds 1 to the degree of each of its two ends. So the number of odd-degree vertices is always **even**.

In a directed graph, Σ in-degree = Σ out-degree = |E|.`,
      },
      {
        title: "Tree vs graph (asked in SPPU May/June 2024)",
        markdown: `| Point | Tree | Graph |
|---|---|---|
| Root | Exactly one | No root |
| Cycles | Not allowed | Allowed |
| Edges (n vertices) | Exactly n − 1 | 0 to n(n − 1)/2 (simple, undirected) |
| Paths between two nodes | Exactly one | Zero, one or many |
| Relationship | Parent–child hierarchy | Any network |
| Traversal | Pre/in/post/level order | BFS, DFS |

Every tree is a connected acyclic graph, but not every graph is a tree.`,
      },
    ],
    diagrams: [
      {
        id: "graph-types",
        caption: "Undirected, directed and weighted graphs on the same 4 vertices",
        explanation: "The positions of the vertices are identical in all three panels. Only the edge type changes: plain lines, arrows, or lines with costs.",
        labels: [
          { label: "Undirected", meaning: "A–B can be travelled both ways." },
          { label: "Directed", meaning: "A→B exists but B→A does not." },
          { label: "Weighted", meaning: "B–C costs 1, cheaper than going B–A–C (4 + 2)." },
        ],
      },
    ],
    example: {
      title: "Airline routes (Unit II case study)",
      markdown: "Each **city** is a vertex and each **direct flight** is an edge weighted by its **fare**. If a flight only runs one way, the graph is **directed**. *Can I get from Pune to Guwahati?* is a connectivity question (BFS/DFS). *What is the cheapest itinerary?* is a shortest-path question (Dijkstra). *What is the cheapest set of routes that links every city?* is a minimum spanning tree question (Prim/Kruskal).",
    },
    examQuestions: [
      {
        kind: "definition",
        marks: 6,
        question: "Define the following terms: i) Complete graph ii) Connected graph iii) Subgraph.",
        answer: "**i) Complete graph:** an undirected graph in which every pair of distinct vertices is joined by an edge. Kₙ has n(n − 1)/2 edges (e.g. K₄ has 6).\n\n**ii) Connected graph:** an undirected graph in which there is a path between every pair of vertices.\n\n**iii) Subgraph:** G′ = (V′, E′) is a subgraph of G = (V, E) if V′ ⊆ V and E′ ⊆ E, and every edge in E′ joins vertices of V′.\n\nDraw a small example of each: K₄; a connected 4-vertex graph; and the subgraph formed by 3 of its vertices with the edges between them.",
        simplified: "Complete means every vertex is directly connected to every other. Connected means you can reach anyone from anyone, perhaps through others. A subgraph is a piece cut out of a bigger graph.",
      },
      {
        kind: "short",
        marks: 6,
        question: "Differentiate between tree and graph.",
        answer: "| Point | Tree | Graph |\n|---|---|---|\n| Root | Exactly one root | No root |\n| Cycles | Not allowed | Allowed |\n| Edges | n − 1 for n nodes | Any number |\n| Path between two nodes | Exactly one | Zero, one or many |\n| Parent/child | Every node except root has one parent | No parent concept |\n| Traversal | Preorder, inorder, postorder, level order | BFS, DFS |\n| Example | File system | Road network |\n\nA tree is a special graph: connected and acyclic.",
      },
    ],
    revision: {
      points: [
        "G = (V, E). Directed edges ⟨u,v⟩ have order; undirected (u,v) do not.",
        "Σ degrees = 2|E| (handshake property).",
        "Complete graph Kₙ has n(n − 1)/2 edges.",
        "Connected = path between every pair. Tree = connected + acyclic.",
      ],
      keyTerms: ["Vertex", "Edge", "Degree", "In-degree", "Out-degree", "Path", "Cycle", "Connected", "Complete", "Subgraph"],
      memoryTricks: ["**Complete** = everyone shakes hands with everyone: n people make n(n − 1)/2 handshakes."],
      commonMistakes: [
        "Confusing **connected** (a path exists) with **complete** (a direct edge exists).",
        "Writing ⟨A,B⟩ = ⟨B,A⟩ for a directed graph.",
      ],
      summary: "A graph is vertices plus edges. Its edges can be directed or weighted. A tree is a graph with no cycles.",
    },
    quiz: [
      { id: "q1", prompt: "In a directed graph, the number of edges leaving a vertex is its:", options: ["In-degree", "Out-degree", "Total degree", "Weight"], correctIndex: 1, explanation: "Out-degree counts edges originating from that vertex." },
      { id: "q2", prompt: "A graph where every pair of vertices has a direct edge is called:", options: ["A tree", "A complete graph", "A simple graph", "A cyclic graph"], correctIndex: 1, explanation: "By definition, a complete graph connects every vertex pair directly." },
      { id: "q3", type: "fill", prompt: "A complete undirected graph with 6 vertices has ____ edges.", answers: ["15", "fifteen"], explanation: "n(n − 1)/2 = 6 × 5 / 2 = 15." },
      { id: "q4", type: "truefalse", prompt: "An undirected graph can have exactly three vertices of odd degree.", correctIndex: 1, explanation: "False. Σ degrees = 2|E| is even, so the number of odd-degree vertices must be even." },
      { id: "q5", diagram: "graph-types", prompt: "In the weighted graph, what is the cheapest cost from A to B?", options: ["4", "3", "1", "6"], correctIndex: 1, explanation: "A–C–B costs 2 + 1 = 3, cheaper than the direct edge of 4." },
    ],
    pyqs: [{ label: "EXPECTED QUESTION", question: "Define the following graph terms: vertex, edge, degree, path, cycle, connected graph.", marks: "4" }],
  },

  "ads-u2-t2": {
    intro: "Before an algorithm can work on a graph, the graph has to be **stored**. The syllabus lists four representations. The choice affects memory use and the speed of every algorithm that follows.",
    objectives: [
      "Build the adjacency matrix and adjacency list of a given graph",
      "Compare matrix vs list for space and time",
      "Draw an adjacency multilist with its node structure",
      "Explain the inverse adjacency list for directed graphs",
    ],
    difficulty: "Medium",
    minutes: 40,
    concept: {
      what: "A **graph representation** is a data structure that records which vertices are adjacent. **Adjacency matrix** is a V × V table. **Adjacency list** gives each vertex a linked list of its neighbours. **Adjacency multilist** stores each undirected edge as **one** node shared by both endpoint lists. **Inverse adjacency list** gives each vertex a list of the vertices that point **into** it.",
      why: "A matrix answers *is u connected to v?* in O(1) but costs O(V²) memory, even for a sparse graph. A list costs only O(V + E) and makes visiting all neighbours fast, which BFS, DFS, Prim and Dijkstra all do.",
      how: "Number the vertices 0 … V−1. For a matrix, set M[i][j] = 1 (or the weight) for every edge. For a list, append j to list[i], and also append i to list[j] if the graph is undirected.",
      where: "Matrix: dense graphs and Floyd–Warshall. List: road and social networks (sparse), BFS, DFS and Dijkstra. Multilist: algorithms that must mark each undirected edge once. Inverse list: finding the predecessors in a dependency graph.",
    },
    sections: [
      {
        title: "Adjacency matrix",
        markdown: `- M[i][j] = 1 if edge (i, j) exists, else 0. For weighted graphs store the weight, and use ∞ or 0 where there is no edge.
- **Undirected graph ⇒ symmetric matrix.** The row sum is the degree of the vertex.
- **Directed graph:** the row sum is the out-degree and the column sum is the in-degree.
- Space **O(V²)**. Edge check **O(1)**. Listing the neighbours of v takes **O(V)**.`,
      },
      {
        title: "Adjacency list",
        markdown: `- An array of V head pointers. list[v] is a linked list of the vertices adjacent to v.
- An undirected edge appears **twice** (once in each endpoint's list). A directed edge appears once.
- Space **O(V + E)**. Edge check **O(degree)**. Listing the neighbours of v takes **O(degree)**.

| Operation | Matrix | List |
|---|---|---|
| Space | O(V²) | O(V + E) |
| Is (u, v) an edge? | O(1) | O(deg u) |
| Visit all neighbours of u | O(V) | O(deg u) |
| Best for | Dense graphs | Sparse graphs |`,
      },
      {
        title: "Adjacency multilist (undirected graphs)",
        markdown: `Each edge is **one node**, shared by the lists of both its endpoints:

| mark | vertex1 | vertex2 | link1 | link2 |
|---|---|---|---|---|

- **mark:** has this edge been processed?
- **link1:** next edge node in **vertex1's** list. **link2:** next edge node in **vertex2's** list.

For the graph in the diagrams (edges N1 = A–B, N2 = A–C, N3 = B–C, N4 = C–D):

| Edge | v1 | v2 | link1 (next for v1) | link2 (next for v2) |
|---|---|---|---|---|
| N1 | A | B | N2 | N3 |
| N2 | A | C | NULL | N3 |
| N3 | B | C | NULL | N4 |
| N4 | C | D | NULL | NULL |

Vertex heads: A → N1, B → N1, C → N2, D → N4.
Following the lists: A: N1 → N2. B: N1 → N3. C: N2 → N3 → N4. D: N4.`,
      },
      {
        title: "Inverse adjacency list (directed graphs)",
        markdown: `For each vertex, list the vertices that have an edge **into** it (its predecessors).

Directed graph A→B, B→C, C→A, C→D:

| Vertex | Adjacency list (out) | Inverse adjacency list (in) |
|---|---|---|
| A | B | C |
| B | C | A |
| C | A, D | B |
| D | – | C |

The length of an inverse list is the **in-degree**, available without scanning the whole graph.`,
      },
    ],
    diagrams: [
      { id: "adjacency-matrix", caption: "Adjacency matrix of the undirected graph", explanation: "Highlighted cells are edges. The matrix is symmetric about the diagonal because the graph is undirected. Row C has three 1s, so deg(C) = 3." },
      { id: "adjacency-list", caption: "Adjacency list of the same graph", explanation: "Four head nodes and eight list nodes: each of the 4 undirected edges appears twice. Total space is O(V + E)." },
    ],
    example: {
      title: "Instagram followers",
      markdown: "Instagram has billions of users, but each person follows only a few hundred accounts. An adjacency **matrix** would need billions × billions cells, almost all of them 0. An adjacency **list** stores only the real *follows*. The **inverse adjacency list** of an account is its **followers** list.",
    },
    examQuestions: [
      {
        kind: "short",
        marks: 6,
        question: "Elaborate the terminologies: i) Graph ii) Adjacency list iii) Adjacency matrix.",
        answer: "**i) Graph:** G = (V, E), a set of vertices V and a set of edges E, each edge joining a pair of vertices. It can be directed or undirected, and weighted or unweighted.\n\n**ii) Adjacency list:** an array of V lists. list[v] holds every vertex adjacent to v. Space O(V + E), best for sparse graphs.\n\n**iii) Adjacency matrix:** a V × V matrix with M[i][j] = 1 (or the weight) if edge (i, j) exists, else 0. Space O(V²), edge check in O(1), symmetric for undirected graphs.\n\n[[diagram:adjacency-matrix]]\n[[diagram:adjacency-list]]",
      },
      {
        kind: "long",
        marks: 6,
        question: "Write in brief about adjacency multilist. Build the adjacency multilist for a given undirected graph.",
        answer: "**Adjacency multilist:** a representation for undirected graphs in which each edge (u, v) is stored as **one node** that is linked into the lists of both u and v. An adjacency list would store the same edge twice.\n\n**Node structure:** | mark | v1 | v2 | link1 | link2 |\n- mark: flag for whether the edge has been visited\n- link1: next edge of v1\n- link2: next edge of v2\n\n**Example** (edges A–B, A–C, B–C, C–D):\n\n| Edge | v1 | v2 | link1 | link2 |\n|---|---|---|---|---|\n| N1 | A | B | N2 | N3 |\n| N2 | A | C | NULL | N3 |\n| N3 | B | C | NULL | N4 |\n| N4 | C | D | NULL | NULL |\n\nHeads: A→N1, B→N1, C→N2, D→N4.\n\n**Advantage:** each edge is stored and marked exactly once, which is useful when an algorithm must process every edge one time.",
        simplified: "Instead of writing each road twice (once from each city's side), write it once on a card and let both cities' lists point to that card.",
      },
    ],
    revision: {
      points: [
        "Matrix: O(V²) space, O(1) edge check, symmetric if undirected.",
        "List: O(V + E) space; an undirected edge appears twice.",
        "Multilist: one node per undirected edge, | mark | v1 | v2 | link1 | link2 |.",
        "Inverse list: predecessors of each vertex; its length = in-degree.",
      ],
      keyTerms: ["Adjacency matrix", "Adjacency list", "Multilist", "Inverse adjacency list", "Sparse", "Dense"],
      memoryTricks: ["**Matrix = Many cells** (V²). **List = Little memory** (V + E)."],
      commonMistakes: [
        "Forgetting to add an undirected edge to **both** lists.",
        "Saying a directed graph's matrix is symmetric.",
        "Mixing up link1 and link2 in a multilist. link1 always follows **vertex1's** list.",
      ],
      summary: "Choose a matrix for dense graphs and quick edge checks. Choose a list for sparse graphs and traversals.",
    },
    quiz: [
      { id: "q1", prompt: "Adjacency matrix representation uses space proportional to:", options: ["V + E", "V²", "E²", "log V"], correctIndex: 1, explanation: "A V×V matrix needs O(V²) space regardless of how many edges actually exist." },
      { id: "q2", prompt: "For a sparse graph, the more space-efficient representation is usually:", options: ["Adjacency matrix", "Adjacency list", "Both are equal", "Neither works for sparse graphs"], correctIndex: 1, explanation: "Adjacency list uses O(V+E) space, much better than O(V²) when E is small relative to V²." },
      { id: "q3", prompt: "Adjacency multilist is primarily useful for:", options: ["Weighted directed graphs", "Avoiding duplicate edge representation in undirected graphs", "Finding shortest paths", "Detecting negative cycles"], correctIndex: 1, explanation: "It represents each undirected edge once, shared between both vertices' lists." },
      { id: "q4", type: "truefalse", prompt: "The adjacency matrix of every directed graph is symmetric.", correctIndex: 1, explanation: "False. Symmetry holds for undirected graphs; ⟨u,v⟩ in a digraph doesn't imply ⟨v,u⟩." },
      { id: "q5", type: "fill", diagram: "adjacency-list", prompt: "An undirected graph has 4 edges. Its adjacency list contains ____ list nodes (excluding heads).", answers: ["8", "eight"], explanation: "Each undirected edge appears in both endpoint lists: 2 × 4 = 8." },
    ],
    pyqs: [{ label: "EXPECTED QUESTION", question: "Represent a given graph using adjacency matrix and adjacency list.", marks: "6" }],
  },

  "ads-u2-t3": {
    notesMarkdown: `# Dynamic Graphs vs. Static Graphs

## Static graph
The structure (vertices and edges) is **fixed** once built — no insertions or deletions during use. Good fit: **adjacency matrix**, since you know V in advance and don't need to resize anything; lookups stay O(1).

## Dynamic graph
Vertices and/or edges **change over time** — new nodes join, edges are added/removed (e.g., a live social network, a road network under construction, a live flight-route network). Good fit: **adjacency list**, since it naturally supports adding/removing an edge in O(1) (append/remove from a list) without needing to resize a whole matrix.

## Why the distinction matters for choosing a representation
This is the practical decision-making layer on top of the previous topic: don't just memorize adjacency matrix vs list — know that the right choice also depends on whether the graph is expected to **change** after construction. Exams often frame this as "which representation would you choose for X real-world scenario, and why?"

## Exam angle (4 marks)
Give one real scenario for a static graph (e.g., map of fixed highway network) and one for a dynamic graph (e.g., social media friend connections), and justify the representation choice for each.`,
    quiz: [
      { id: "q1", prompt: "A graph whose vertices/edges change frequently at runtime is best called:", options: ["Static graph", "Dynamic graph", "Complete graph", "Weighted graph"], correctIndex: 1, explanation: "Dynamic graphs change structure over time, unlike fixed static graphs." },
      { id: "q2", prompt: "Adjacency list is generally preferred for dynamic graphs mainly because:", options: ["It always uses less memory than a matrix", "It supports easy addition/removal of edges", "It allows O(1) edge existence checks", "It only works for trees"], correctIndex: 1, explanation: "Lists can grow/shrink easily per vertex without resizing a whole matrix." },
    ],
    pyqs: [
      { label: "PRACTICE QUESTION", question: "Differentiate between static and dynamic graphs with one real-world example each.", marks: "4" },
    ],
  },

  "ads-u2-t4": {
    intro: "**BFS** and **DFS** are the two basic ways to visit every vertex of a graph. Prim, Dijkstra, cycle detection and topological sort all build on them. SPPU papers ask for the algorithm, the pseudo-C code and a traversal of a given graph.",
    objectives: [
      "Perform BFS and DFS on a graph and write the visiting order",
      "Show the queue (BFS) or stack (DFS) contents step by step",
      "Write BFS and DFS in pseudo C/C++ for an adjacency matrix",
      "List applications of graphs, BFS and DFS",
    ],
    difficulty: "Medium",
    minutes: 45,
    concept: {
      what: "**Breadth First Search (BFS)** visits a start vertex, then **all its neighbours**, then their neighbours, and so on, level by level. **Depth First Search (DFS)** goes **as deep as possible** along one path, then **backtracks** to try the next branch.",
      why: "A graph has no root and may contain cycles. A traversal needs a rule for which vertex to visit next, and a **visited[]** array so it never processes a vertex twice. Without visited[], a cycle would make the traversal loop forever.",
      how: "BFS keeps the discovered vertices in a **queue (FIFO)**, so the nearest ones come out first. DFS keeps them on a **stack (LIFO)**, either an explicit stack or the recursion call stack, so the most recently discovered vertex is explored first.",
      where: "BFS: fewest-hops shortest path, web crawlers, people-you-may-know (friends at distance 2), network broadcasting. DFS: cycle detection, topological sort, connected components, maze solving, finding paths.",
    },
    sections: [
      {
        title: "BFS trace on the diagram's graph (start A, neighbours in alphabetical order)",
        markdown: `| Step | Dequeued (visit) | Enqueued | Queue after step |
|---|---|---|---|
| 0 | – | A | A |
| 1 | A | B, C | B C |
| 2 | B | D, E | C D E |
| 3 | C | F | D E F |
| 4 | D | – | E F |
| 5 | E | – (F already visited) | F |
| 6 | F | – | empty |

**BFS order: A B C D E F**`,
      },
      {
        title: "DFS trace (recursive, start A)",
        markdown: `| Call stack (bottom → top) | Action |
|---|---|
| A | visit A, go to first unvisited neighbour B |
| A B | visit B, go to D |
| A B D | visit D; D has no unvisited neighbour, so backtrack |
| A B E | visit E, go to F |
| A B E F | visit F, go to C (via F–C) |
| A B E F C | visit C; everything is visited, so unwind |

**DFS order: A B D E F C**`,
      },
      {
        title: "Pseudo C: DFS on an adjacency matrix (SPPU May/June 2025)",
        markdown: "```c\nint visited[MAX];            /* all 0 initially */\n\nvoid dfs(int v, int n, int adj[MAX][MAX]) {\n    visited[v] = 1;\n    printf(\"%d \", v);\n    for (int w = 0; w < n; w++)\n        if (adj[v][w] == 1 && !visited[w])\n            dfs(w, n, adj);   /* go deeper first */\n}\n```\nTime **O(V²)** with a matrix (the row of every vertex is scanned), **O(V + E)** with a list.",
      },
      {
        title: "Pseudo C: BFS on an adjacency matrix",
        markdown: "```c\nvoid bfs(int s, int n, int adj[MAX][MAX]) {\n    int queue[MAX], front = 0, rear = 0;\n    int visited[MAX] = {0};\n    visited[s] = 1;\n    queue[rear++] = s;                 /* enqueue start */\n    while (front < rear) {\n        int v = queue[front++];        /* dequeue */\n        printf(\"%d \", v);\n        for (int w = 0; w < n; w++)\n            if (adj[v][w] == 1 && !visited[w]) {\n                visited[w] = 1;        /* mark when enqueued */\n                queue[rear++] = w;\n            }\n    }\n}\n```",
      },
      {
        title: "BFS vs DFS",
        markdown: `| Point | BFS | DFS |
|---|---|---|
| Data structure | Queue | Stack / recursion |
| Order | Level by level | Deep first, then backtrack |
| Shortest path (unweighted) | Yes, fewest edges | Not guaranteed |
| Memory | Can be large (whole frontier) | O(depth) |
| Typical uses | Shortest hops, broadcasting | Cycles, topological sort, components |
| Time | O(V + E) list / O(V²) matrix | O(V + E) list / O(V²) matrix |`,
      },
    ],
    diagrams: [
      {
        id: "bfs-dfs",
        caption: "BFS and DFS from A on the same graph",
        explanation: "The red numbers give the visiting order. Both traversals take neighbours in alphabetical order. They visit the same set of vertices in a different order.",
      },
    ],
    example: {
      title: "Finding friends on a social network",
      markdown: "**BFS** from you finds your friends first (distance 1), then friends-of-friends (distance 2). That is how *people you may know* works. **DFS** is like following one chain of profile links as far as it goes before coming back, which suits questions like *is there any path at all?*",
    },
    examQuestions: [
      {
        kind: "long",
        marks: 6,
        question: "Write an algorithm for BFS traversal of a graph.",
        answer: "**Algorithm BFS(G, s)**\n1. Mark every vertex unvisited. Create an empty queue Q.\n2. Mark s visited and enqueue s.\n3. While Q is not empty:\n   1. v ← dequeue(Q); visit v.\n   2. For each vertex w adjacent to v: if w is not visited, mark w visited and enqueue w.\n4. Stop.\n\n[[diagram:bfs-dfs|Example: BFS from A gives A B C D E F]]\n\n**Complexity:** O(V + E) with an adjacency list; O(V²) with a matrix.",
        simplified: "Start at one vertex, put its neighbours in a line, and keep taking the first one out of the line and adding its new neighbours to the back.",
      },
      {
        kind: "short",
        marks: 6,
        question: "Write the applications of: i) Graph ii) BFS iii) DFS.",
        answer: "**i) Graph:** road/airline networks, computer networks, social networks, web page links, task scheduling with dependencies, circuit design.\n\n**ii) BFS:** shortest path in an unweighted graph (fewest edges), finding all nodes within k hops, web crawling, network broadcasting, checking whether a graph is bipartite, and the level-by-level idea behind Prim's and Dijkstra's algorithms.\n\n**iii) DFS:** detecting cycles, topological sorting, finding connected components, finding a path between two vertices, maze and puzzle solving (backtracking), and finding bridges and articulation points.",
      },
    ],
    revision: {
      points: [
        "BFS → **queue**, level by level; DFS → **stack/recursion**, deep first.",
        "Always keep visited[], because graphs can have cycles.",
        "Mark a vertex visited **when it is enqueued** in BFS. Otherwise duplicates can enter the queue.",
        "Both run in O(V + E) with a list and O(V²) with a matrix.",
        "BFS gives the fewest-edge path in an unweighted graph.",
      ],
      keyTerms: ["BFS", "DFS", "Queue", "Stack", "visited[]", "Backtracking", "O(V + E)"],
      memoryTricks: ["**B**FS = **B**readth = **B**ig circle of ripples in water. **D**FS = **D**ive **D**eep, then come back up."],
      commonMistakes: [
        "Using a stack for BFS or a queue for DFS.",
        "Not stating the neighbour order. Different orders give different but equally valid traversals, so write *neighbours taken in alphabetical/numerical order*.",
        "Forgetting the visited check, which repeats vertices on cycles.",
      ],
      summary: "BFS spreads out level by level using a queue. DFS goes deep using a stack. Show the queue or stack at every step in the exam.",
    },
    quiz: [
      { id: "q1", prompt: "DFS is typically implemented using a:", options: ["Queue", "Stack (or recursion)", "Priority queue", "Hash table"], correctIndex: 1, explanation: "DFS dives deep using LIFO order — a stack or recursion call stack." },
      { id: "q2", prompt: "For an unweighted graph, which traversal guarantees the shortest path (fewest edges)?", options: ["DFS", "BFS", "Both equally", "Neither"], correctIndex: 1, explanation: "BFS explores level by level, so the first time it reaches a vertex is via the fewest edges." },
      { id: "q3", diagram: "bfs-dfs", prompt: "If DFS from A took neighbours in reverse alphabetical order, which vertex would be visited second?", options: ["B", "C", "D", "F"], correctIndex: 1, explanation: "A's neighbours are B and C. In reverse order C is taken first." },
      { id: "q4", type: "fill", prompt: "The time complexity of BFS using an adjacency list is O(____).", answers: ["V+E", "V + E", "E+V", "n+e"], explanation: "Each vertex is enqueued once and each adjacency list is scanned once." },
      { id: "q5", type: "truefalse", prompt: "In BFS, a vertex should be marked visited when it is dequeued, not when it is enqueued.", correctIndex: 1, explanation: "False. Mark it when enqueued. Otherwise the same vertex can be enqueued several times." },
      { id: "q6", type: "short", prompt: "Why does a graph traversal need a visited[] array but a tree traversal does not?", modelAnswer: "A graph can contain cycles, and several paths can lead to the same vertex. Without visited[], a vertex would be processed again or the traversal would loop forever. A tree has exactly one path to each node.", explanation: "This is the key structural difference between trees and graphs." },
    ],
    pyqs: [{ label: "EXPECTED QUESTION", question: "Perform DFS and BFS traversal on a given graph starting from a specified vertex and list the order of visited nodes.", marks: "6" }],
  },

  "ads-u2-t5": {
    notesMarkdown: `# Minimum Spanning Tree — Prim's Algorithm

## What is an MST?
A **Minimum Spanning Tree** connects all V vertices of a weighted, connected, undirected graph using exactly V − 1 edges, with the **minimum possible total edge weight**, and no cycles.

## Prim's approach — "grow one tree"
Start from any single vertex and **greedily grow** the tree by always adding the **cheapest edge that connects a vertex already in the tree to a vertex not yet in the tree**.

\`\`\`
1. Pick any start vertex, add it to MST set.
2. Repeat until all vertices included:
     - look at all edges from MST-set vertices to non-MST vertices
     - pick the minimum-weight such edge
     - add that edge and the new vertex to the MST set
\`\`\`

Using a **min-priority queue (min-heap)** to always fetch the cheapest connecting edge: **O(E log V)**.

## Dry-run intuition
It behaves like water flooding outward from a single starting point — the tree only ever grows at its boundary, always taking the cheapest available step outward.

## Exam angle (6–8 marks)
Given a weighted graph, apply Prim's starting from a specified vertex, show the edges picked **in order**, and state the final total MST weight. Drawing the growing tree after each step earns extra credit.`,
    quiz: [
      { id: "q1", prompt: "Prim's algorithm grows the MST by always adding:", options: ["The cheapest edge overall, regardless of connectivity", "The cheapest edge connecting the current tree to an outside vertex", "A random edge", "The most expensive edge first"], correctIndex: 1, explanation: "Prim's only considers edges that connect the growing tree to a new vertex." },
      { id: "q2", prompt: "An MST of a graph with V vertices has exactly how many edges?", options: ["V", "V − 1", "V + 1", "2V"], correctIndex: 1, explanation: "A spanning tree always has exactly V − 1 edges to connect V vertices without cycles." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Find the Minimum Spanning Tree of a given weighted graph using Prim's algorithm, showing each step.", marks: "8" },
    ],
  },

  "ads-u2-t6": {
    notesMarkdown: `# Minimum Spanning Tree — Kruskal's Algorithm

## Kruskal's approach — "pick globally cheapest edges"
Unlike Prim's (which grows one connected tree), Kruskal's looks at **all edges sorted by weight** and greedily adds each one **as long as it doesn't form a cycle** — regardless of which component it connects.

\`\`\`
1. Sort all edges by weight, ascending.
2. For each edge (u, v) in that order:
     if u and v are in different components:
        add edge to MST
        union the two components
3. Stop when V − 1 edges have been added.
\`\`\`

## Cycle detection — Union-Find (Disjoint Set)
To check "are u and v already connected?" efficiently, Kruskal's uses the **Union-Find** data structure: \`find(x)\` tells you which component x belongs to, \`union(x, y)\` merges two components. With path compression + union by rank, these operations are nearly O(1).

**Time complexity:** O(E log E) — dominated by the sort.

## Prim's vs. Kruskal's — the comparison exams love
| | Prim's | Kruskal's |
|---|---|---|
| Approach | Grows one tree from a vertex | Picks globally cheapest edges |
| Structure used | Min-heap | Union-Find + sorted edge list |
| Better for | Dense graphs | Sparse graphs |

## Exam angle (6–8 marks)
Given the same weighted graph as a Prim's question, re-solve with Kruskal's and compare the edge-selection order — they usually produce the **same total weight** but can pick a **different set of edges** if there are ties.`,
    quiz: [
      { id: "q1", prompt: "Kruskal's algorithm processes edges in order of:", options: ["Vertex number", "Increasing weight", "Decreasing weight", "Random order"], correctIndex: 1, explanation: "Kruskal's sorts all edges ascending by weight and greedily picks cycle-free ones." },
      { id: "q2", prompt: "Kruskal's algorithm uses which data structure to detect cycles efficiently?", options: ["Stack", "Queue", "Union-Find (Disjoint Set)", "Hash table"], correctIndex: 2, explanation: "Union-Find quickly checks whether adding an edge would connect two vertices already in the same component." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Find the Minimum Spanning Tree of a given weighted graph using Kruskal's algorithm, showing each step.", marks: "8" },
    ],
  },

  "ads-u2-t7": {
    notesMarkdown: `# Dijkstra's Single Source Shortest Path

## The problem
Given a weighted graph with **non-negative** edge weights and a source vertex, find the shortest distance from the source to **every other vertex**.

## Algorithm (greedy)
\`\`\`
1. dist[source] = 0, dist[all others] = infinity
2. Add all vertices to a min-priority queue keyed by dist[]
3. While queue not empty:
     u = vertex with minimum dist[] (extract-min)
     for each neighbor v of u:
         if dist[u] + weight(u, v) < dist[v]:
             dist[v] = dist[u] + weight(u, v)     # "relax" the edge
4. dist[] now holds shortest distance from source to every vertex
\`\`\`

## Why it needs non-negative weights
Dijkstra's **commits** to a vertex's shortest distance once it's extracted from the priority queue — if a later negative-weight edge could still shrink that distance, the algorithm's answer would be wrong. (Bellman-Ford handles negative weights instead, at higher cost — beyond this syllabus but good context.)

## Complexity
Using a binary min-heap: **O((V + E) log V)**.

## Exam angle (8 marks)
Trace Dijkstra's on a given weighted graph from a specified source, showing the dist[] array updating after each vertex is finalized, and give the final shortest-path distances to all vertices. Case-study link: your syllabus's airline-routing problem is literally this algorithm.`,
    quiz: [
      { id: "q1", prompt: "Dijkstra's algorithm requires edge weights to be:", options: ["All equal", "Non-negative", "All negative", "Integers only"], correctIndex: 1, explanation: "Negative weights can break Dijkstra's greedy 'finalize and never revisit' assumption." },
      { id: "q2", prompt: "The process of updating dist[v] when a shorter path through u is found is called:", options: ["Hashing", "Relaxing the edge", "Threading", "Rotating"], correctIndex: 1, explanation: "This update step is standard terminology called 'edge relaxation.'" },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Apply Dijkstra's algorithm to find the shortest path from a given source vertex to all other vertices in a weighted graph.", marks: "8" },
    ],
  },

  "ads-u2-t8": {
    notesMarkdown: `# All Pairs Shortest Path — Floyd-Warshall Algorithm

## The problem
Find the shortest distance between **every pair** of vertices (not just from one source, unlike Dijkstra's). Works even with **negative edge weights**, as long as there's no negative-weight cycle.

## The idea — Dynamic Programming
Consider paths that are only allowed to pass through an increasing set of "intermediate" vertices {1, 2, ..., k}, and ask: does routing *through* vertex k give a shorter path than what we already know?

\`\`\`
dist[i][j] = initial edge weight (or infinity if no direct edge; 0 if i == j)

for k = 1 to V:
    for i = 1 to V:
        for j = 1 to V:
            dist[i][j] = min( dist[i][j], dist[i][k] + dist[k][j] )
\`\`\`

After the outer loop finishes for all k, \`dist[i][j]\` holds the true shortest path between every pair.

## Complexity
Three nested loops over V vertices → **O(V³)**. Despite being cubic, it's simple to implement and works for all-pairs in one pass (vs. running Dijkstra's V times, which would be O(V·(V+E)log V) — Floyd-Warshall is often simpler for dense graphs).

## Exam angle (8 marks)
Given a small graph's initial distance matrix, apply Floyd-Warshall showing the **matrix after each value of k**, not just the final answer — examiners specifically check the intermediate matrices.`,
    quiz: [
      { id: "q1", prompt: "Floyd-Warshall finds:", options: ["Shortest path from one source only", "Shortest path between every pair of vertices", "Only the MST", "Only cycles in the graph"], correctIndex: 1, explanation: "It's an all-pairs shortest path algorithm, unlike Dijkstra's single-source approach." },
      { id: "q2", prompt: "The time complexity of Floyd-Warshall is:", options: ["O(V)", "O(V log V)", "O(V²)", "O(V³)"], correctIndex: 3, explanation: "Three nested loops over all V vertices give O(V³)." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Apply Floyd-Warshall's algorithm to find all-pairs shortest paths for a given weighted graph, showing the matrix at each iteration.", marks: "8" },
    ],
  },

  "ads-u3-t1": {
    notesMarkdown: `# Introduction to Hashing

## The problem hashing solves
In an unsorted array/linked list, search is O(n). In a balanced BST, search is O(log n). **Hashing aims for O(1) average-case** search, insertion, and deletion by computing *directly* where a key should live, instead of comparing against other keys.

## Core idea
A **hash function** h(key) maps a key to an index in a fixed-size array (the **hash table**). To find a key, you don't search — you compute its index and look there directly.

\`\`\`
key "Atharva" --> h(key) --> index 7 --> table[7]
\`\`\`

## Comparison table (a favorite exam question)
| Structure | Search | Insert | Delete | Ordered? |
|---|---|---|---|---|
| Array (unsorted) | O(n) | O(1) | O(n) | No |
| Linked list | O(n) | O(1) | O(n) | No |
| Balanced BST | O(log n) | O(log n) | O(log n) | Yes |
| Hash table | O(1) avg | O(1) avg | O(1) avg | No |

The catch: hashing's O(1) is an **average case** — different keys can map to the *same* index (a **collision**), and handling that well is the whole subject of this unit.

## Exam angle (2–4 marks)
"Compare hashing with arrays, linked lists, and trees" — reproduce the table above with a one-line justification for each row.`,
    quiz: [
      { id: "q1", prompt: "The average-case time complexity for search in a well-designed hash table is:", options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], correctIndex: 2, explanation: "Hashing computes the index directly instead of comparing keys, giving O(1) average search." },
      { id: "q2", prompt: "When two different keys map to the same hash table index, it is called a:", options: ["Rotation", "Collision", "Thread", "Cycle"], correctIndex: 1, explanation: "A collision is when h(key1) == h(key2) for two distinct keys." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Compare hashing with arrays, linked lists, and trees in terms of time complexity.", marks: "4" },
    ],
  },

  "ads-u3-t2": {
    notesMarkdown: `# Hash Table and Operations

## Structure
A hash table is an array of **buckets** (slots), each capable of holding one or more entries (depending on the collision strategy used — see that topic). Size of table = **m**.

## Core operations
- **Insert(key, value):** compute index = h(key), place the entry there (handle collision if the slot is occupied).
- **Search(key):** compute index = h(key), check that slot (and any collision chain/probe sequence) for a match.
- **Delete(key):** locate the entry like search, then remove it — careful handling needed in open addressing (see Collision Resolution topic) so later searches aren't broken.

## Bucket roles
Each bucket may need to store: the key, the value/data, and (for chaining) a pointer to the next entry in that bucket's list, or (for open addressing) status flags like EMPTY / OCCUPIED / DELETED.

## Performance metric — Load Factor
**Load factor (α) = n / m**, where n = number of entries currently stored, m = table size.
- Low α → few collisions, fast operations, but wasted space.
- High α (close to or above 1) → heavy collisions, operations degrade toward O(n).
- This single number is *the* indicator of when a hash table needs to grow (rehash) — covered in the "Hash Table Overflow" topic.

## Exam angle (4 marks)
Define load factor with its formula, explain what a high vs. low load factor implies for performance, and state the three core operations with their average time complexity.`,
    quiz: [
      { id: "q1", prompt: "Load factor of a hash table is defined as:", options: ["m / n", "n / m", "n × m", "n − m"], correctIndex: 1, explanation: "Load factor α = number of entries (n) divided by table size (m)." },
      { id: "q2", prompt: "A high load factor generally leads to:", options: ["Fewer collisions", "Faster operations always", "More collisions and degraded performance", "No effect on performance"], correctIndex: 2, explanation: "As the table fills up, more keys compete for fewer free slots, increasing collisions." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Explain the structure of a hash table and define load factor with its significance.", marks: "4" },
    ],
  },

  "ads-u3-t3": {
    notesMarkdown: `# Hash Functions — Properties of a Good Hash Function

A hash function's quality directly determines how often collisions occur, so a good one must satisfy:

1. **Uniform distribution:** keys should be spread evenly across all table slots, minimizing clustering in any one region.
2. **Deterministic:** the same key must always produce the same index (otherwise search would fail to find previously inserted data).
3. **Fast to compute:** hashing should be cheap — O(1) ideally — otherwise it defeats the purpose of fast lookup.
4. **Minimizes collisions:** even though collisions can't be eliminated entirely (pigeonhole principle: more possible keys than slots), a good function keeps them rare for typical input patterns.
5. **Uses the entire key:** ignoring parts of a key (e.g., only the first character of a name) causes poor distribution and heavy clustering.
6. **Avoids predictable patterns:** should not produce an easily reverse-engineered or clustering-prone pattern for common key sequences (e.g., consecutive integers should not all map near each other).

## Why this is tested as a standalone topic
Different hash function types (next topic) each satisfy these properties to different degrees — examiners want you to **judge** a hash function, not just compute one.

## Exam angle (2–4 marks)
"List and explain properties of a good hash function" — use the numbered list above; adding a one-line real consequence (e.g., "poor distribution → clustering → degraded O(1) to O(n)") earns extra marks.`,
    quiz: [
      { id: "q1", prompt: "A good hash function should primarily aim to:", options: ["Use only part of the key for speed", "Distribute keys uniformly across the table", "Always map to index 0", "Produce the same index for different purposes"], correctIndex: 1, explanation: "Uniform distribution minimizes clustering and keeps operations close to O(1)." },
      { id: "q2", prompt: "A hash function must be deterministic, meaning:", options: ["It changes output randomly each time", "The same key always produces the same index", "It only works on strings", "It ignores the key's value"], correctIndex: 1, explanation: "Without determinism, you could never reliably find a previously inserted key again." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "List and explain the properties of a good hash function.", marks: "4" },
    ],
  },

  "ads-u3-t4": {
    notesMarkdown: `# Types of Hash Functions

## 1. Division method
\`h(k) = k mod m\`
Simple and fast. **Choose m as a prime number** not close to a power of 2 — this avoids poor distribution when keys share common factors with m.

## 2. Multiplication method
\`h(k) = floor( m × (k·A mod 1) )\`, where A is a constant between 0 and 1 (Knuth suggests A ≈ 0.6180339887, the golden ratio conjugate).
Less sensitive to the choice of m than the division method.

## 3. Mid-square method
Square the key, then extract the **middle digits** of the result as the index.
Example: key = 1234 → 1234² = 1522756 → take middle digits, e.g. "227" → index.
Works well because middle digits of a square depend on all digits of the original key, improving distribution.

## 4. Folding method
Split the key into equal-sized parts, **add the parts together** (ignoring overflow or wrapping it in), use the result as the index.
Example: key = 123456789, split into 123 | 456 | 789 → sum = 1368 → use last digits as index.

## 5. Extraction method
Use only **selected digits/characters** of the key (e.g., specific positions) to compute the index — fast but risks poor distribution if those positions correlate across many keys.

## 6. Universal hashing
Instead of one fixed function, **randomly select a hash function from a predefined family** of functions at runtime. This defeats an adversary who might deliberately choose keys to cause worst-case collisions against *any single* fixed function.

## Exam angle (6–8 marks)
"Explain any four types of hash functions with suitable examples" — pick division, multiplication, mid-square, and folding; work a numeric example for each.`,
    quiz: [
      { id: "q1", prompt: "In the division method h(k) = k mod m, m should ideally be:", options: ["A power of 2", "A prime number", "An even number", "Equal to the key size"], correctIndex: 1, explanation: "Choosing m as prime (avoiding powers of 2) helps spread keys more uniformly." },
      { id: "q2", prompt: "The mid-square method computes the index by:", options: ["Taking the key mod table size", "Squaring the key and extracting middle digits", "Splitting the key and adding parts", "Randomly selecting a function"], correctIndex: 1, explanation: "Mid-square squares the key, then uses the middle digits of the result." },
      { id: "q3", prompt: "Universal hashing defends against worst-case collisions by:", options: ["Using a single very complex formula", "Randomly picking a hash function from a family at runtime", "Always using the division method", "Avoiding hashing altogether"], correctIndex: 1, explanation: "Randomizing which function is used prevents an attacker from predicting collisions in advance." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Explain division, multiplication, mid-square, and folding hash function methods with examples.", marks: "8" },
    ],
  },

  "ads-u3-t5": {
    diagrams: [{ id: "hash-collision", caption: "Chaining vs linear probing" }],
    notesMarkdown: `# Collision and Resolution Techniques

## What is a collision?
When two different keys hash to the **same index**: h(k1) = h(k2), k1 ≠ k2. Unavoidable in general (more possible keys than table slots — pigeonhole principle), so every hash table needs a resolution strategy.

## 1. Open Addressing (all data stays inside the array itself)
- **Linear probing:** on collision, check the next slot (index + 1, wrapping around); keep going until an empty slot is found.
  - Problem: **primary clustering** — consecutive runs of occupied slots grow, making future collisions worse.
- **Quadratic probing:** check index + 1², index + 2², index + 3²... instead of a fixed step.
  - Reduces primary clustering, but can still suffer **secondary clustering** (keys with the same initial hash follow the same probe sequence).
- **Double hashing:** step size itself is computed by a *second* hash function: index = (h1(k) + i × h2(k)) mod m.
  - Best distribution among the three — different keys with the same h1 still spread out differently via h2.

## 2. Separate Chaining (data lives outside the array)
Each bucket holds a **linked list** of all entries that hashed to it. On collision, simply append to that bucket's list.
- Simple to implement, performance degrades gracefully even past load factor 1, but needs extra pointer memory.

## Comparison (common exam ask)
| | Open addressing | Separate chaining |
|---|---|---|
| Storage | All in array | Array + linked lists |
| Load factor limit | Must stay < 1 | Can exceed 1 |
| Cache performance | Better (array locality) | Worse (pointer chasing) |
| Deletion | Tricky (needs special marker) | Easy (remove from list) |

## Exam angle (6–8 marks)
Given a sequence of keys and a table size, insert them using **linear probing**, then redo with **separate chaining** — this side-by-side practice is the single most common hashing question.`,
    quiz: [
      { id: "q1", prompt: "Linear probing's main drawback is:", options: ["It can't handle any collisions", "Primary clustering — long runs of filled slots", "It needs a second hash function", "It only works for strings"], correctIndex: 1, explanation: "Sequential probing causes filled slots to clump together, worsening future collisions." },
      { id: "q2", prompt: "Double hashing computes the probe step using:", options: ["A constant step of 1", "The square of the attempt number", "A second independent hash function", "The table size only"], correctIndex: 2, explanation: "Double hashing uses h2(k) to determine step size, improving distribution over linear/quadratic probing." },
      { id: "q3", prompt: "Separate chaining resolves collisions by:", options: ["Probing to the next array slot", "Storing colliding entries in a linked list per bucket", "Rehashing the entire table immediately", "Ignoring the new key"], correctIndex: 1, explanation: "Each bucket holds a list of all keys that hashed there, so collisions just extend the list." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Insert a given set of keys into a hash table using linear probing and separate chaining; show both resulting tables.", marks: "8" },
    ],
  },

  "ads-u3-t6": {
    notesMarkdown: `# Hash Table Overflow and Management

## When does overflow happen?
In **open addressing**, the table is a fixed-size array — once it's full (or the load factor crosses a safe threshold, typically around 0.7), insertion either fails or probing becomes extremely slow (long probe sequences). In **separate chaining**, the table technically never "overflows" in the same hard sense, but very long chains degrade performance toward O(n) per bucket.

## The fix: Rehashing
1. Allocate a **new, larger table** (commonly double the size, chosen prime for good distribution).
2. **Recompute the hash** of every existing key using the new table size (since \`h(k) = k mod m\` changes when m changes).
3. Reinsert every entry into the new table.

This is an O(n) one-time cost, but it's **amortized** across many cheap insertions, so the *average* cost per insertion stays O(1) over the table's lifetime — the same idea behind dynamic array (ArrayList/vector) resizing.

## Deletion marker issue (open addressing specific)
You cannot simply mark a deleted slot as "empty" in open addressing — that would break probing for other keys that passed through that slot on their original probe sequence. Instead, use a special **"deleted" marker (tombstone)**: search continues past it, but insertion may reuse it.

## Exam angle (4–6 marks)
Explain why overflow happens, describe rehashing step by step, and explain the special handling deletion needs in open addressing (tombstones) — this last point is frequently missed by students.`,
    quiz: [
      { id: "q1", prompt: "Rehashing involves:", options: ["Deleting all entries permanently", "Creating a larger table and reinserting all entries with recomputed hashes", "Switching from chaining to probing only", "Ignoring the overflow"], correctIndex: 1, explanation: "Rehashing grows the table and recomputes every key's index for the new size." },
      { id: "q2", prompt: "In open addressing, deleting an entry outright (marking the slot 'empty') is risky because:", options: ["It changes the key's hash value", "It can break the probe sequence for other keys", "It automatically triggers a rehash", "Deletion isn't allowed in hash tables"], correctIndex: 1, explanation: "Other keys may have probed past that slot; marking it fully empty would wrongly terminate their search early." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Explain hash table overflow and how rehashing manages it.", marks: "4" },
    ],
  },

  "ads-u3-t7": {
    notesMarkdown: `# Applications of Hashing

Hashing isn't just a textbook structure — it's everywhere in real systems:

- **Symbol tables in compilers:** mapping variable/function names to their type, scope, and memory location during compilation — needs fast lookup as the compiler scans code.
- **Database indexing:** hash indexes let a database jump straight to the disk block containing a record, instead of scanning the table.
- **Caches:** e.g., a web browser cache or CPU cache uses hashing to quickly check "do I already have this resource stored?"
- **Password storage:** passwords are stored as a **hash** of the password (often with extra techniques like salting), never as plain text — the system verifies a login by hashing the entered password and comparing hashes, not comparing raw passwords.
- **Duplicate/plagiarism detection:** hashing chunks of a document lets you quickly check whether the same content appears elsewhere.
- **Blockchain:** every block is linked via cryptographic hashes of the previous block's content, which is what makes tampering detectable.
- **Hash-based sets/maps in programming languages:** Python's \`dict\`/\`set\`, Java's \`HashMap\`/\`HashSet\`, C++'s \`unordered_map\` are all direct applications of everything in this unit.

## Exam angle (4 marks)
"List and briefly explain four real-world applications of hashing" — one line of *why* hashing fits each use case (not just the name) earns full marks.`,
    quiz: [
      { id: "q1", prompt: "Storing passwords as hashes instead of plain text is done primarily for:", options: ["Faster login speed", "Security — originals aren't recoverable from the hash", "Reducing storage space", "Making passwords shorter"], correctIndex: 1, explanation: "A good hash function makes it computationally infeasible to reverse the hash to recover the original password." },
      { id: "q2", prompt: "Python's dict and Java's HashMap are direct real-world applications of:", options: ["Graph traversal", "Hashing", "Heap sort", "B-Trees"], correctIndex: 1, explanation: "Both are hash-table-based key-value structures built on the concepts in this unit." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "List and explain any four real-world applications of hashing.", marks: "4" },
    ],
  },

  "ads-u4-t1": {
    notesMarkdown: `# Symbol Table — Static and Dynamic Tree Table

## What's a symbol table (in this context)?
A structure that stores a set of keys (e.g., identifiers, dictionary words) along with associated information, supporting search — and in search-tree form, it's literally a BST-like structure holding those keys.

## Static tree table
The tree's **structure is fixed once built** and does not change through insertions/deletions during use — typically built once from a **known, fixed set of keys with known access frequencies**, optimized for minimum expected search cost. The **Optimal Binary Search Tree (OBST)**, covered next, is the classic example: you build it once, knowing in advance how often each key will be searched, and never restructure it afterward.

## Dynamic tree table
The tree's **structure can change** as operations happen — insertions, deletions, or even re-arrangements in response to usage patterns. AVL trees, Red-Black trees, and Splay trees (all later in this unit) are dynamic tree tables: they adapt their shape over time to stay efficient.

## Why the distinction matters
It's a framing device for the rest of Unit IV: OBST (static, optimized once for known frequencies) vs. AVL/Red-Black/Splay (dynamic, self-adjusting without needing frequencies known in advance).

## Exam angle (4 marks)
"Differentiate between static and dynamic tree tables with an example of each" — pair OBST with static, AVL/Splay with dynamic.`,
    quiz: [
      { id: "q1", prompt: "A symbol table whose structure is fixed once built, optimized for known access frequencies, is called a:", options: ["Dynamic tree table", "Static tree table", "Hash table", "Threaded tree"], correctIndex: 1, explanation: "Static tree tables (like OBST) are built once and not restructured afterward." },
      { id: "q2", prompt: "AVL and Splay trees are examples of:", options: ["Static tree tables", "Dynamic tree tables", "Hash tables", "Adjacency lists"], correctIndex: 1, explanation: "They continuously adapt their structure as operations occur, making them dynamic." },
    ],
    pyqs: [
      { label: "PRACTICE QUESTION", question: "Differentiate between static and dynamic tree tables, giving one example data structure for each.", marks: "4" },
    ],
  },

  "ads-u4-t2": {
    notesMarkdown: `# Weight Balanced Tree — Optimal Binary Search Tree (OBST)

## The problem OBST solves
A regular BST treats every key as equally likely to be searched. But in real use, some keys are searched **far more often** than others (e.g., common words in a dictionary lookup). If you know each key's **search probability** in advance, you can build a BST that minimizes the **expected total search cost**, by placing frequently-searched keys **closer to the root**.

## Setup
- Keys k₁ < k₂ < ... < kₙ with search probabilities p₁...pₙ (searching for an existing key)
- "Gaps" between keys (and before/after) with probabilities q₀...qₙ (searching for a key that doesn't exist, falling between ki and ki+1)
- **Cost of a BST** = Σ (depth of each key × its probability), roughly — placing a high-probability key at a shallow depth reduces overall expected cost.

## The goal
Find the tree **shape** (which key becomes root, which go left/right) that **minimizes this expected cost** — not necessarily the most "balanced-looking" tree, but the one that's cheapest *on average* given the actual usage pattern.

## Why "weight balanced"
It's balanced by **weight (probability)**, not by height like AVL — a heavily-searched key sits near the root even if that makes the tree's shape look lopsided by height.

## Exam angle (4–6 marks)
Define OBST, explain the cost formula conceptually, and state the goal (minimize expected search cost given known probabilities) — the actual construction method is covered in the next topic (OBST as Dynamic Programming).`,
    quiz: [
      { id: "q1", prompt: "OBST aims to minimize:", options: ["The height of the tree", "The expected (probability-weighted) search cost", "The number of leaves", "The memory used per node"], correctIndex: 1, explanation: "OBST places frequently searched keys closer to the root to reduce average search cost, using known probabilities." },
      { id: "q2", prompt: "OBST construction requires which extra information not needed by a plain BST?", options: ["Key values only", "Search probabilities for each key (and gaps)", "The tree's final height", "A hash function"], correctIndex: 1, explanation: "Without known access probabilities, there's no basis for deciding which key deserves to be near the root." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Explain the concept of Optimal Binary Search Tree and the cost function used to evaluate it.", marks: "4" },
    ],
  },

  "ads-u4-t3": {
    notesMarkdown: `# OBST as an Example of Dynamic Programming

## Why Dynamic Programming fits
Building the truly optimal tree by brute force (trying every possible root choice recursively) recomputes the same sub-problems repeatedly — "what's the optimal tree for keys i..j?" shows up again and again for overlapping ranges. DP solves each sub-problem **once** and reuses the result.

## The recurrence
Let \`cost[i][j]\` = minimum cost of an OBST built from keys \`ki+1...kj\`. Let \`w[i][j]\` = sum of all probabilities (key + gap) in that range.

\`\`\`
cost[i][i] = q_i                         (empty range — just the gap probability)
cost[i][j] = min over r in (i, j] of:
             cost[i][r-1] + cost[r][j] + w[i][j]
\`\`\`
Interpretation: try **every key r** as the root of the i..j range; the cost is the optimal cost of its left part + optimal cost of its right part + w[i][j] (because every node in this subtree is one level deeper than it would be in the sub-problems alone, adding w[i][j] accounts for that).

## Building up the table
Fill \`cost[][]\` for increasing range sizes (1 key, then 2 keys, then 3, ...), using previously computed smaller ranges — classic **bottom-up DP**. 

## Complexity
Naive DP: **O(n³)** (n² sub-problems, each trying O(n) possible roots). This can be optimized to O(n²) using Knuth's observation about optimal root monotonicity, but O(n³) is the version expected at this syllabus level.

## Exam angle (8 marks)
Given keys with probabilities, build the full cost table step-by-step and state the final minimum cost and the resulting optimal tree structure — this is the classic "construct OBST for the given data" long-answer question.`,
    quiz: [
      { id: "q1", prompt: "The standard dynamic programming solution for OBST has time complexity:", options: ["O(n)", "O(n log n)", "O(n²)", "O(n³)"], correctIndex: 3, explanation: "Filling the cost table with O(n²) sub-problems, each trying O(n) roots, gives O(n³)." },
      { id: "q2", prompt: "In the OBST recurrence, trying every key r as root within a range and combining left/right optimal costs is an example of:", options: ["Greedy choice", "Dynamic programming over subproblems", "Hashing", "Graph traversal"], correctIndex: 1, explanation: "This bottom-up combination of overlapping subproblem solutions is the defining trait of DP." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Construct the Optimal Binary Search Tree for a given set of keys and their search probabilities using dynamic programming.", marks: "8" },
    ],
  },

  "ads-u4-t4": {
    diagrams: [{ id: "avl-rotations", caption: "The four AVL rotation cases" }],
    notesMarkdown: `# Height Balanced Tree — AVL Tree

## Balance factor
For every node: **balance factor = height(left subtree) − height(right subtree)**. An AVL tree requires this to be **−1, 0, or +1** for *every* node — the first self-balancing BST you'll study.

## Why it matters
A plain BST can degrade to O(n) height if keys are inserted in sorted order. AVL guarantees height stays **O(log n)**, so search/insert/delete all stay O(log n) guaranteed, not just on average.

## Rebalancing via rotations
After an insertion (or deletion) makes some node's balance factor become ±2, fix it with a rotation:
- **LL case** (left-left heavy): single **right rotation**.
- **RR case** (right-right heavy): single **left rotation**.
- **LR case** (left-right heavy): left rotation on the child, then right rotation on the node.
- **RL case** (right-left heavy): right rotation on the child, then left rotation on the node.

\`\`\`
LL case example:
      30                20
     /                 /  \\
   20        -->      10   30
   /
 10
(single right rotation at 30)
\`\`\`

## Exam angle (8 marks)
"Construct an AVL tree by inserting the given sequence of keys, showing all rotations performed" — this is the single most common Unit IV long-answer question; practice identifying LL/RR/LR/RL correctly, since misidentifying the case is the most common mistake.`,
    quiz: [
      { id: "q1", prompt: "In an AVL tree, the balance factor of every node must be within:", options: ["0 to 1", "-1, 0, or +1", "-2 to +2", "Any value"], correctIndex: 1, explanation: "AVL trees enforce a strict balance factor range of -1, 0, or +1 at every node." },
      { id: "q2", prompt: "A left-left (LL) imbalance is fixed using:", options: ["A single left rotation", "A single right rotation", "A double rotation (LR)", "No rotation needed"], correctIndex: 1, explanation: "LL heaviness is corrected with one single right rotation at the unbalanced node." },
      { id: "q3", prompt: "The guaranteed height of an AVL tree with n nodes is:", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], correctIndex: 1, explanation: "AVL's strict balancing keeps height logarithmic in the worst case, unlike a plain BST." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Construct an AVL tree by inserting a given sequence of keys, showing all rotations performed at each step.", marks: "8" },
    ],
  },

  "ads-u4-t5": {
    notesMarkdown: `# Red-Black Tree

## The coloring rules
Every node is colored **red** or **black**, and the tree must satisfy:
1. The **root is always black**.
2. Every leaf (null/NIL node) is considered black.
3. A **red node cannot have a red child** (no two reds in a row on any path).
4. Every path from a node to any of its descendant NIL leaves has the **same number of black nodes** (the "black-height").

## Why these rules guarantee balance
Rule 4 ensures no path can be more than **twice as long** as any other path from the same node (the longest possible path alternates red-black-red-black, the shortest is all black) — this bounds the height at **O(log n)** without needing AVL's stricter, more rotation-heavy balance factor rule.

## Rebalancing
Insertions/deletions are fixed using **rotations + recoloring** — generally **fewer rotations** than AVL per operation (though AVL trees are more tightly balanced and give faster lookups). This trade-off — "AVL: faster search, more rotation overhead on updates" vs. "Red-Black: cheaper updates, slightly taller tree" — is exactly why **Red-Black trees are used in C++'s std::map, Java's TreeMap**, where updates are frequent.

## Exam angle (6 marks)
State the four coloring rules, explain why rule 4 bounds the height, and name one real library that uses Red-Black trees (shows applied understanding, not just rote rules).`,
    quiz: [
      { id: "q1", prompt: "In a Red-Black tree, the root must always be:", options: ["Red", "Black", "Either color", "Unlabeled"], correctIndex: 1, explanation: "Rule 1 of Red-Black trees requires the root to be black." },
      { id: "q2", prompt: "A red node is NOT allowed to have a child that is:", options: ["Black", "Red", "A leaf", "The root"], correctIndex: 1, explanation: "No two red nodes may appear consecutively on any path." },
      { id: "q3", prompt: "Red-Black trees are generally preferred over AVL trees when:", options: ["Lookups are extremely rare", "Frequent insertions/deletions need cheaper rebalancing", "Height must be minimized exactly", "Only balanced data is stored"], correctIndex: 1, explanation: "Red-Black trees need fewer rotations per update, trading slightly taller trees for cheaper modifications." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "State the properties of a Red-Black tree and explain how they ensure the tree remains balanced.", marks: "6" },
    ],
  },

  "ads-u4-t6": {
    notesMarkdown: `# AA Tree

## What it is
An AA tree is a **simplified variant of the Red-Black tree**, designed to make implementation easier by restricting how red nodes may appear.

## The key restriction
In an AA tree, a red node is **only allowed to be a right child** — never a left child. This single rule eliminates several of the rebalancing cases Red-Black trees must handle (no "red left child" cases exist at all), drastically simplifying the insertion/deletion logic.

## How balance is tracked
Instead of color as a separate field, AA trees often use a **level** number per node (conceptually similar to "black height" in Red-Black trees): a node's level reflects how many black nodes would be above it in red-black terms. Maintaining consistent levels after insertion/deletion is done via two simple operations:
- **Skew:** fixes a left-leaning red link by rotating right.
- **Split:** fixes two consecutive right-leaning red links by rotating left and incrementing a level.

## Why it's taught alongside Red-Black
It demonstrates that the same balancing guarantee (O(log n) height) can be reached with **fewer implementation cases**, at the cost of being (very slightly) less tightly balanced than a true Red-Black tree in some edge cases.

## Exam angle (4 marks)
"What is an AA tree and how does it simplify Red-Black tree balancing?" — the key answer point is the single restriction (red nodes only as right children) and the two operations (skew, split).`,
    quiz: [
      { id: "q1", prompt: "In an AA tree, a red node is restricted to only ever be a:", options: ["Left child", "Right child", "Root", "Leaf"], correctIndex: 1, explanation: "This restriction eliminates several Red-Black rebalancing cases, simplifying implementation." },
      { id: "q2", prompt: "The two core rebalancing operations in an AA tree are called:", options: ["Rotate and Merge", "Skew and Split", "Insert and Delete", "Push and Pop"], correctIndex: 1, explanation: "Skew fixes left-leaning red links; split fixes consecutive right-leaning red links." },
    ],
    pyqs: [
      { label: "PRACTICE QUESTION", question: "Explain how an AA tree simplifies the balancing rules of a Red-Black tree.", marks: "4" },
    ],
  },

  "ads-u4-t7": {
    notesMarkdown: `# K-Dimensional Tree (KD Tree)

## The problem
A regular BST only compares **one value** per key. But what about data with multiple dimensions — e.g., 2D points (x, y), or a database record with several searchable fields? A KD tree generalizes BST partitioning to **k dimensions**.

## The idea
At each level of the tree, split the data using a **different dimension**, cycling through them as you go deeper:
- Depth 0 (root): split by **x**-coordinate
- Depth 1: split by **y**-coordinate
- Depth 2: back to **x**-coordinate (for 2D data, dimensions cycle every 2 levels)

\`\`\`
Example (2D points), splitting alternately on x then y:
           (5,4)        <- split by x at root
          /     \\
     (2,3)       (8,1)  <- split by y here
     /   \\         ...
  (1,1) (3,6)
\`\`\`

## Why it's useful
Enables efficient:
- **Range search:** "find all points within this rectangle"
- **Nearest neighbor search:** "find the closest point to a given query point"
Both run in roughly **O(log n)** for a balanced KD tree (vs. O(n) brute-force scanning), which matters a lot for spatial data — maps, computer graphics, machine learning (k-NN classification).

## Exam angle (4–6 marks)
"Construct a KD tree for the given set of 2D points, showing which dimension is used to split at each level" — track which axis you're splitting on at every depth; this is the most common mistake (forgetting to alternate dimensions).`,
    quiz: [
      { id: "q1", prompt: "A KD tree generalizes BST partitioning for data with:", options: ["Only string keys", "Multiple dimensions (e.g., 2D or 3D points)", "Only integer keys", "No numeric data at all"], correctIndex: 1, explanation: "KD trees split space along alternating dimensions to handle multi-dimensional data." },
      { id: "q2", prompt: "In a 2D KD tree, the splitting dimension at each depth typically:", options: ["Stays fixed at x always", "Alternates between x and y as depth increases", "Is chosen randomly each time", "Doesn't matter"], correctIndex: 1, explanation: "Alternating dimensions ensures the space gets partitioned along every axis as you go deeper." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Construct a K-dimensional tree for a given set of 2D points and explain its use in nearest-neighbor search.", marks: "6" },
    ],
  },

  "ads-u4-t8": {
    notesMarkdown: `# Splay Tree

## The idea — self-adjusting via "splaying"
A splay tree is a BST where, after **every** access (search, insert, or delete), the accessed node is moved all the way to the **root** through a series of rotations called **splaying**. The intuition: recently/frequently accessed keys should be cheap to access again (like a cache).

## The three splay cases (applied repeatedly until node reaches root)
- **Zig:** node's parent is the root — single rotation.
- **Zig-Zig:** node and its parent are both left children (or both right children) — rotate the grandparent first, then the parent.
- **Zig-Zag:** node is a left child and its parent is a right child (or vice versa) — rotate the parent first, then the grandparent (like a double rotation, similar in spirit to AVL's LR/RL).

\`\`\`
Zig-Zig example (both left children):
         C                A
        /                  \\
       B          -->        B
      /                       \\
     A                         C
(rotate at C, then at B — not simultaneously, which is the key difference from a single AVL double-rotation)
\`\`\`

## Complexity
No strict balance guarantee on a single operation (a splay tree *can* look skewed momentarily), but has excellent **amortized O(log n)** performance over a sequence of operations — and frequently-accessed items become very fast to re-access since they stay near the root.

## Exam angle (6–8 marks)
"Perform the given sequence of searches on a splay tree, showing the tree shape after each splay operation" — track whether each step is zig, zig-zig, or zig-zag; mixing these up is the most common error.`,
    quiz: [
      { id: "q1", prompt: "After accessing a node in a splay tree, that node is moved to:", options: ["A leaf position", "The root, via splaying rotations", "The deepest level", "It stays in place"], correctIndex: 1, explanation: "Splaying always brings the accessed node to the root via a sequence of rotations." },
      { id: "q2", prompt: "Splay trees provide which performance guarantee?", options: ["Strict O(log n) per single operation, always", "Amortized O(log n) over a sequence of operations", "O(1) for every operation", "No guarantee at all"], correctIndex: 1, explanation: "A single operation can be slower, but the average cost over many operations is O(log n)." },
      { id: "q3", prompt: "The 'Zig-Zig' splay case applies when:", options: ["The node is the root's direct child", "The node and its parent are both left children (or both right)", "The node is a left child and its parent is a right child", "The tree has only one node"], correctIndex: 1, explanation: "Zig-Zig handles the case where node and parent lean the same direction, rotating grandparent first." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Perform a sequence of search operations on a given BST using the splay tree technique, showing the tree after each splay.", marks: "8" },
    ],
  },

  "ads-u5-t1": {
    notesMarkdown: `# m-way Search Trees

## Generalizing beyond binary
An m-way search tree lets each node hold **up to m − 1 keys** and have **up to m children** — a direct generalization of the binary search tree (which is the special case m = 2).

## Structure rule
For a node with keys \`k1 < k2 < ... < k(m-1)\` and children \`C0, C1, ..., C(m-1)\`:
- All keys in subtree \`C0\` are **less than** k1
- All keys in subtree \`Ci\` are **between** ki and k(i+1)
- All keys in subtree \`C(m-1)\` are **greater than** k(m-1)

\`\`\`
Example (m = 4, up to 3 keys/node):
           [20 | 40 | 60]
          /    |    |    \\
       <20   20-40 40-60  >60
\`\`\`

## Searching
Compare the target key against the keys in the current node to decide **which child subtree** to descend into — exactly like a binary search generalizes to a multi-way comparison within the node (binary search within the node's key list is common for large m).

## Why this matters
m-way trees are the conceptual foundation for **B-Trees and B+ Trees** (next topics) — the structures real databases and filesystems use, because a wide branching factor keeps the tree's height very small even for millions of keys, which matters enormously when each node is a disk read.

## Exam angle (4 marks)
Define m-way search tree structure and searching rule, and explain why larger m reduces tree height for the same number of keys — this sets up the motivation for B-Trees.`,
    quiz: [
      { id: "q1", prompt: "An m-way search tree node can have up to how many children?", options: ["m − 1", "m", "2m", "m + 1"], correctIndex: 1, explanation: "A node with up to m-1 keys partitions data into up to m child subtrees." },
      { id: "q2", prompt: "A binary search tree is an m-way search tree with m equal to:", options: ["1", "2", "3", "Any value"], correctIndex: 1, explanation: "BST is the special case where each node has at most 1 key and 2 children (m=2)." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Define m-way search trees and explain the searching procedure with a suitable example.", marks: "4" },
    ],
  },

  "ads-u5-t2": {
    diagrams: [{ id: "b-trees", caption: "B-tree vs B+ tree" }],
    notesMarkdown: `# B-Tree

## Definition and properties
A B-Tree of order m is a **balanced** m-way search tree where:
- Every node has **between ⌈m/2⌉ − 1 and m − 1 keys** (except the root, which can have fewer).
- Every node has **between ⌈m/2⌉ and m children** (except leaves, which have none, and the root).
- **All leaves appear at the same depth** — this is the critical balance guarantee.

This "at least half full" rule (except the root) is what keeps the tree from becoming sparse and tall, guaranteeing height stays **O(log n)** even with a huge branching factor.

## Insertion
Insert the key into the appropriate leaf (found via search). If that node now **overflows** (exceeds m − 1 keys), **split** it: the median key moves **up** into the parent, and the node splits into two. This split can **cascade up** to the root — if the root itself splits, the tree grows one level taller (this is how B-Trees grow upward from the root, unlike a BST growing downward from leaves).

## Deletion
Remove the key; if a node now **underflows** (fewer than ⌈m/2⌉ − 1 keys), fix it by either:
- **Borrowing** a key from an adjacent sibling (via the parent), or
- **Merging** with a sibling (pulling a key down from the parent) — which can cascade upward similarly to insertion splits.

## Why it matters — disk efficiency
B-Trees are built specifically for **disk-based** storage (filesystems, databases): each node is sized to match a disk block, so a wide branching factor means very few disk reads are needed to reach any key — this is *the* reason B-Trees, not AVL/Red-Black trees, are used for on-disk indexes.

## Exam angle (8 marks)
"Construct a B-Tree of order m by inserting the given keys, showing all node splits" — this is a guaranteed long-answer question; track overflow and the median-key-moves-up rule carefully at each step.`,
    quiz: [
      { id: "q1", prompt: "In a B-Tree, when a node overflows during insertion, it is fixed by:", options: ["Deleting the smallest key", "Splitting the node and moving the median key up to the parent", "Converting it to a leaf", "Merging with the root only"], correctIndex: 1, explanation: "Node splits push the median key up, which can cascade all the way to the root." },
      { id: "q2", prompt: "A defining property of B-Trees is that:", options: ["Only the root can have children", "All leaves appear at the same depth", "Each node has exactly 2 children", "Keys don't need to be sorted"], correctIndex: 1, explanation: "Keeping all leaves at the same depth is what guarantees B-Trees stay balanced." },
      { id: "q3", prompt: "B-Trees are especially well-suited for:", options: ["In-memory only small datasets", "Disk-based storage like databases and filesystems", "Representing graphs", "Hash-based lookups"], correctIndex: 1, explanation: "Their wide branching factor minimizes disk reads, matching how storage devices read in blocks." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Construct a B-Tree of a given order by inserting a sequence of keys, showing all splits performed.", marks: "8" },
    ],
  },

  "ads-u5-t3": {
    diagrams: [{ id: "b-trees", caption: "B-tree vs B+ tree" }],
    notesMarkdown: `# B+ Tree

## Key difference from a B-Tree
In a B+ Tree:
- **All actual data (values)** are stored only in the **leaf nodes**.
- **Internal nodes store only keys**, used purely to guide the search (routing) — they don't hold data themselves, even if that key also appears as a leaf.
- **Leaf nodes are linked together** in a chain (like a linked list), left to right in sorted order.

\`\`\`
Internal (routing only):        [ 30 | 60 ]
                                /     |     \\
Leaves (hold real data,     [10,20]→[30,40,50]→[60,70,80]
linked left-to-right):
\`\`\`

## Why the leaf-linking matters
This single design choice makes **range queries** (e.g., "find all records between 25 and 65") extremely efficient: find the starting leaf via one search, then just **walk the linked list** of leaves — no need to re-traverse the tree for each subsequent record. Plain B-Trees don't support this as cleanly.

## Searching, insertion, deletion
Same general shape as a B-Tree (search by comparing against routing keys; insertion/deletion handle overflow via split and underflow via borrow/merge) — but because data only lives in leaves, every search always travels the full height to a leaf (consistent cost per lookup, unlike a B-Tree where some keys live in internal nodes and are "found early").

## Why databases prefer B+ Trees over B-Trees
Sequential/range access is extremely common in database queries, and the linked-leaf structure directly serves that — this is why nearly all real relational database indexes use B+ Trees, not plain B-Trees.

## Exam angle (6–8 marks)
"Differentiate between B-Tree and B+ Tree" is a guaranteed question — the two points above (data-only-in-leaves, linked leaves) are the core answer; also mention a small worked insertion example.`,
    quiz: [
      { id: "q1", prompt: "In a B+ Tree, actual data records are stored:", options: ["Only in internal nodes", "Only in leaf nodes", "In both internal and leaf nodes equally", "Nowhere — only keys are stored"], correctIndex: 1, explanation: "Internal nodes in a B+ Tree hold only routing keys; all data lives in the leaves." },
      { id: "q2", prompt: "B+ Trees are especially efficient for range queries because:", options: ["Internal nodes hold all the data", "Leaf nodes are linked together sequentially", "They never need rebalancing", "They use hashing internally"], correctIndex: 1, explanation: "Linked leaves let you scan a range by walking the leaf chain instead of re-traversing the tree." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Differentiate between B-Tree and B+ Tree, and construct a B+ Tree for a given set of keys.", marks: "8" },
    ],
  },

  "ads-u5-t4": {
    diagrams: [{ id: "heap", caption: "Max heap and its array" }],
    notesMarkdown: `# Heap — Basic Concepts, Min and Max Heap

## Structure
A heap is a **complete binary tree** (every level full except possibly the last, which fills left to right) satisfying the **heap property**:
- **Max-heap:** every parent's value ≥ both its children's values → the **maximum** element is always at the root.
- **Min-heap:** every parent's value ≤ both its children's values → the **minimum** element is always at the root.

\`\`\`
Max-heap example:
          90
        /    \\
      70      80
     /  \\    /
    40   50 60
\`\`\`
Note: a heap is **not** a BST — there's no left-right ordering rule, only parent-vs-child.

## Why "complete" matters
Being a complete binary tree is exactly what makes the **array representation from Unit I, Topic 2** (parent/child via index math: left = 2i+1, right = 2i+2) perfectly space-efficient for a heap — no wasted slots, unlike an arbitrary binary tree.

## Why heaps exist
They're the standard structure behind a **priority queue**: always being able to grab the max (or min) element in O(log n), without needing to fully sort all elements. This directly powers Prim's and Dijkstra's algorithms (Unit II), which repeatedly need "give me the cheapest/next vertex."

## Exam angle (2–4 marks)
"Define max-heap and min-heap with examples" — draw one small example of each, and explicitly state that a heap is a complete binary tree, which is the detail most answers forget to mention.`,
    quiz: [
      { id: "q1", prompt: "In a max-heap, the maximum element is always located at:", options: ["Any leaf", "The root", "The rightmost node", "The deepest level"], correctIndex: 1, explanation: "The heap property guarantees the maximum (max-heap) or minimum (min-heap) sits at the root." },
      { id: "q2", prompt: "A heap must always be a:", options: ["Binary Search Tree", "Complete binary tree", "Perfect binary tree only", "Skewed tree"], correctIndex: 1, explanation: "Completeness is what allows efficient array-based storage and is required by the heap definition." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Define max-heap and min-heap, giving a diagram for each.", marks: "4" },
    ],
  },

  "ads-u5-t5": {
    diagrams: [{ id: "heap", caption: "Heap stored in an array" }],
    notesMarkdown: `# Realization of Heap and Heap as an ADT

## Array-based realization
Since a heap is always a complete binary tree, it's realized using the **same array index formulas** as Unit I's sequential tree representation:
- Parent of index i → \`floor((i - 1) / 2)\`
- Left child of i → \`2i + 1\`
- Right child of i → \`2i + 2\`

No pointers needed at all — this is why heaps are usually implemented purely as arrays in practice.

## Heap as an Abstract Data Type (ADT) — the operations
- **Insert(value):** place the new value at the next free array slot (end of array), then **"bubble up"** (swap with parent repeatedly) until the heap property is restored. O(log n).
- **Extract-max / Extract-min:** remove the root (the max/min), move the **last element** in the array to the root position, then **"bubble down" / heapify** (swap with the larger/smaller child repeatedly) until the heap property is restored. O(log n).
- **Peek:** just read the root value — O(1), no restructuring needed.

\`\`\`
bubble_down(i):
    largest = i
    l, r = 2i+1, 2i+2
    if l < n and heap[l] > heap[largest]: largest = l
    if r < n and heap[r] > heap[largest]: largest = r
    if largest != i:
        swap(heap[i], heap[largest])
        bubble_down(largest)
\`\`\`

## Exam angle (4–6 marks)
"Define heap as an ADT and explain its insert and extract-max operations with an example" — trace a small insertion (bubble up) and a small extraction (bubble down) on a 5–6 element heap.`,
    quiz: [
      { id: "q1", prompt: "After inserting a new element at the end of a heap's array, you must:", options: ["Sort the whole array", "Bubble the new element up until the heap property holds", "Rebuild the heap from scratch", "Do nothing further"], correctIndex: 1, explanation: "Bubbling up (swapping with parent as needed) restores the heap property in O(log n)." },
      { id: "q2", prompt: "Extracting the max from a max-heap involves moving which element to the root position before heapifying down?", options: ["The smallest element", "The last element in the array", "A random element", "The second-largest element"], correctIndex: 1, explanation: "The last array element replaces the removed root, then bubbles down to restore heap order." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Explain insertion and deletion (extract-max) operations in a max-heap with a suitable example.", marks: "6" },
    ],
  },

  "ads-u5-t6": {
    diagrams: [{ id: "heap", caption: "Max heap used by heap sort" }],
    notesMarkdown: `# Heap Sort and Applications of Heap

## Heap Sort algorithm
1. **Build a max-heap** from the input array — O(n) (not O(n log n); a well-known tighter bound for bottom-up heap construction).
2. **Repeatedly**: swap the root (maximum) with the **last unsorted element**, shrink the heap size by 1, then **bubble down** the new root to restore the heap property.
3. Repeat until the heap size is 1 — the array is now sorted in ascending order (the swaps progressively place the max at the end).

\`\`\`
heapSort(arr):
    buildHeap(arr)              # O(n)
    for end = n-1 down to 1:
        swap(arr[0], arr[end])
        heapify(arr, 0, end)    # restore heap property on reduced range, O(log n)
\`\`\`

## Complexity and properties
- **Time:** O(n log n) in all cases (best, average, worst) — unlike quicksort, which has an O(n²) worst case.
- **Space:** O(1) extra — it's **in-place**.
- **Not stable:** equal elements can get reordered relative to each other.

## Applications of heaps (beyond sorting)
- **Priority queues** — the primary use case; powers task scheduling, event simulation.
- **Graph algorithms** — Prim's and Dijkstra's (Unit II) both rely on a min-heap to always fetch "cheapest next vertex" efficiently.
- **Finding k largest/smallest elements** — maintain a heap of size k instead of sorting the entire dataset, much faster when k ≪ n.
- **Median maintenance** — two heaps (a max-heap for the lower half, a min-heap for the upper half) can track a running median efficiently.

## Exam angle (6–8 marks)
"Sort the given array using heap sort, showing the heap after each major step" is the standard question — show buildHeap's result first, then each swap+heapify round, not just the final sorted array.`,
    quiz: [
      { id: "q1", prompt: "Heap sort's time complexity in the worst case is:", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], correctIndex: 1, explanation: "Heap sort guarantees O(n log n) in all cases, unlike quicksort's O(n²) worst case." },
      { id: "q2", prompt: "Heap sort is considered an in-place algorithm because it uses:", options: ["O(n) extra space", "O(log n) extra space", "O(1) extra space", "O(n²) extra space"], correctIndex: 2, explanation: "Heap sort rearranges elements within the original array, needing only constant extra space." },
      { id: "q3", prompt: "Finding the k largest elements efficiently is best done by maintaining a heap of size:", options: ["n", "k", "1", "n − k"], correctIndex: 1, explanation: "A heap of size k avoids sorting the whole array, giving a faster approach when k is much smaller than n." },
    ],
    pyqs: [
      { label: "EXPECTED QUESTION", question: "Sort a given array using Heap Sort, showing the heap structure after each key step (build heap and each extraction).", marks: "8" },
    ],
  },
};
