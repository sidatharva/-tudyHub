import type { Subject } from "./types";
export type { Subject, Unit, Topic } from "./types";

/**
 * Built-in syllabus. Add a new subject by appending an object here
 * (or import one from Settings → Content without touching code).
 * Topic ids must be unique across all subjects.
 */
export const subjects: Subject[] = [
  {
    id: "ads",
    category: "Programme Core Course",
    code: "PCC-252-CSC",
    name: "Advanced Data Structures",
    university: "Savitribai Phule Pune University (SPPU) · 2024 Course",
    semester: "SE Computer Science · Semester IV",
    status: "active",
    units: [
      {
        id: "ads-u1",
        title: "Unit I — Trees",
        hours: 9,
        color: "#2b6cb0",
        colorDark: "#4f8fd6",
        caseStudy: "Use of Binary tree in expression tree evaluation.",
        topics: [
          { id: "ads-u1-t1", title: "Tree — basic terminology" },
          { id: "ads-u1-t2", title: "Representation using sequential and linked organization" },
          { id: "ads-u1-t3", title: "Binary tree — properties" },
          { id: "ads-u1-t4", title: "Converting tree to binary tree" },
          { id: "ads-u1-t5", title: "Binary tree traversals and Tree Iterators (Inorder, Preorder, Postorder, DFS, BFS)" },
          { id: "ads-u1-t6", title: "Binary Search Tree (BST) and BST operations" },
          { id: "ads-u1-t7", title: "Threaded binary search tree — concepts and threads" },
          { id: "ads-u1-t8", title: "Insertion and deletion of nodes in inorder threaded BST" },
          { id: "ads-u1-t9", title: "Inorder traversal of inorder threaded BST" },
        ],
      },
      {
        id: "ads-u2",
        title: "Unit II — Graph",
        hours: 9,
        color: "#2f855a",
        colorDark: "#3d9f6c",
        caseStudy: "Airlines flight network — find cheapest route between cities.",
        topics: [
          { id: "ads-u2-t1", title: "Graph — basic concepts" },
          { id: "ads-u2-t2", title: "Storage representation: adjacency matrix, adjacency list, adjacency multilist, inverse adjacency list" },
          { id: "ads-u2-t3", title: "Dynamic graphs vs. static graphs" },
          { id: "ads-u2-t4", title: "Traversals — Depth First Search and Breadth First Search" },
          { id: "ads-u2-t5", title: "Minimum Spanning Tree — Prim's Algorithm" },
          { id: "ads-u2-t6", title: "Minimum Spanning Tree — Kruskal's Algorithm" },
          { id: "ads-u2-t7", title: "Dijkstra's Single Source Shortest Path" },
          { id: "ads-u2-t8", title: "All pairs shortest paths — Floyd-Warshall Algorithm" },
        ],
      },
      {
        id: "ads-u3",
        title: "Unit III — Hashing",
        hours: 9,
        color: "#805ad5",
        colorDark: "#9b7be3",
        caseStudy: "Student Records Management with Collision Handling.",
        topics: [
          { id: "ads-u3-t1", title: "Introduction to Hashing — basic concept, comparison with arrays, linked lists, trees" },
          { id: "ads-u3-t2", title: "Hash Table & Operations: structure, insertion, deletion, searching, bucket roles, performance metrics" },
          { id: "ads-u3-t3", title: "Hash Functions — properties of good hash functions" },
          { id: "ads-u3-t4", title: "Types of Hash Functions: division, multiplication, extraction, mid-square, folding, universal hashing" },
          { id: "ads-u3-t5", title: "Collision and Resolution Techniques" },
          { id: "ads-u3-t6", title: "Hash Table Overflow and Management" },
          { id: "ads-u3-t7", title: "Applications of Hashing" },
        ],
      },
      {
        id: "ads-u4",
        title: "Unit IV — Search Trees",
        hours: 9,
        color: "#c05621",
        colorDark: "#d9753a",
        caseStudy: "Keyword search in a document using OBST.",
        topics: [
          { id: "ads-u4-t1", title: "Symbol Table — static tree table and dynamic tree table" },
          { id: "ads-u4-t2", title: "Weight balanced tree — Optimal Binary Search Tree (OBST)" },
          { id: "ads-u4-t3", title: "OBST as an example of Dynamic Programming" },
          { id: "ads-u4-t4", title: "Height Balanced Tree — AVL Tree" },
          { id: "ads-u4-t5", title: "Red-Black Tree" },
          { id: "ads-u4-t6", title: "AA Tree" },
          { id: "ads-u4-t7", title: "K-dimensional Tree" },
          { id: "ads-u4-t8", title: "Splay Tree" },
        ],
      },
      {
        id: "ads-u5",
        title: "Unit V — Multi-way Search Trees & Heap",
        hours: 9,
        color: "#b7307a",
        colorDark: "#d0559a",
        caseStudy: "Inventory Management System using Sequential and Indexed File Organization.",
        topics: [
          { id: "ads-u5-t1", title: "m-way Search Trees — definition and properties, searching" },
          { id: "ads-u5-t2", title: "B Tree — definition, properties, insertion and deletion" },
          { id: "ads-u5-t3", title: "B+ Tree — definition, properties, searching, insertion and deletion" },
          { id: "ads-u5-t4", title: "Heap data structure — basic concepts, Min and Max Heap" },
          { id: "ads-u5-t5", title: "Realization of Heap, Heap as an ADT" },
          { id: "ads-u5-t6", title: "Heap sort and applications of heap" },
        ],
      },
    ],
  },
  {
    id: "dbms",
    category: "Programme Core Course",
    code: "PCC-251-CSC",
    name: "Database Management Systems",
    university: "Savitribai Phule Pune University (SPPU) · 2024 Course",
    semester: "SE Computer Science · Semester IV",
    status: "upcoming",
    units: [],
  },
  {
    id: "stats",
    category: "Programme Core Course",
    code: "PCC-253-CSC",
    name: "Probability and Statistics",
    university: "Savitribai Phule Pune University (SPPU) · 2024 Course",
    semester: "SE Computer Science · Semester IV",
    status: "upcoming",
    units: [],
  },
  {
    id: "iot",
    category: "Multidisciplinary Minor",
    code: "MDM-271-CSC",
    name: "Internet of Things",
    university: "Savitribai Phule Pune University (SPPU) · 2024 Course",
    semester: "SE Computer Science · Semester IV",
    status: "upcoming",
    units: [],
  },
  {
    id: "java",
    category: "Vocational Skill Course",
    code: "VSE-281-CSC",
    name: "Object Oriented Programming in Java",
    university: "Savitribai Phule Pune University (SPPU) · 2024 Course",
    semester: "SE Computer Science · Semester IV",
    status: "upcoming",
    units: [],
  },
];

export function allTopicIds(subject: Subject): string[] {
  return subject.units.flatMap((u) => u.topics.map((t) => t.id));
}
