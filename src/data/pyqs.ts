import type { PYQRecord } from "./types";

/**
 * Central PYQ bank.
 *
 * Rules (enforced by review, not code):
 *  - "VERIFIED PYQ"  → the paper at sources[].url was opened and the question read in it.
 *  - "REPEATED PYQ"  → the same question was verified in 2+ papers (every source listed).
 *  - Never fill session / marks / url from memory. Leave them out if not confirmed.
 *  - Expected and practice questions live in each lesson (content.ts).
 *
 * Research log (2026-12-08):
 *  - No end-sem or in-sem paper for PCC-252-CSC (2024 course) was found online.
 *  - Questions below come from six SPPU papers for 210252 Data Structures and
 *    Algorithms (2019 pattern, SE Sem IV), the predecessor subject. Course code was
 *    read from each paper header. Text extracted from the PDFs; figures are shown as
 *    "[graph figure]" / "[tree figure]" because they could not be extracted — open the
 *    source PDF to see them.
 *  - Questions on topics outside PCC-252-CSC (trie, indexing, file organisation,
 *    skip list, Huffman tree) were left out.
 *  - Archive used: sppupyqs.pages.dev (PDFs served from sppu-pyqs.albatrossc.workers.dev).
 *    Not opened yet: 210252 end-sem 2022–2023 and in-sem Feb 2023 / Mar 2024 papers.
 */
export const pyqBank: PYQRecord[] = [
  {
    "id": "sppu-dsa19-nd25-q1a",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Represent the following graphs using adjacency matrix. [graph figure]",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q1 a)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q1 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t2",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q1b",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Explain Floyd Warshall algorithm to calculate shortest paths.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q1 b)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q1 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t8",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q1c",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Construct the minimal spanning tree for the graph shown below using Kruskal's algorithm. [graph figure]",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q1 c)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q1 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t6",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q2a",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Find the MST for the following graph using Prims algorithm. [graph figure]",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q2 a)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q2 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t5",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q2b",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Explain Depth first traversal of a graph with example.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q2 b)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q2 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t4",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q2c",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Find Single source shortest path using Dijkstra's Algorithm. Select source as vertex 1. [graph figure]",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q2 c)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q2 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t7",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q3a",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "What is K-D tree? Show creation of 2-D tree with example.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q3 a)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q3 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t7",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q3b",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Consider following : Input: keys[] = {10, 12, 20}, freq[] = {34, 8, 50}. Draw all possible BSTs. Find minimum cost of the BST.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q3 b)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q3 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t2",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q3c",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Do the following operations on the tree : i) Zig Zag Rotation ii) Zag Zig Rotation [tree figure]",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q3 c)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q3 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t8",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q4a",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Construct a AVL tree for the following data: 5, 12, 10, 9, 8, 14, 23, 29, 28, 17",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q4 a)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q4 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t4",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q4b",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Define Red- Black tree, state its properties and give suitable example.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q4 b)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q4 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t5",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q4ci",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Illustrate AA tree.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q4 c) i)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q4 c) i)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t6",
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q4cii",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Define splay tree. List the operations and rotations that can be performed on splay tree.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q4 c) ii)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q4 c) ii)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t8",
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q5a",
    "subjectId": "ads",
    "unitId": "ads-u5",
    "label": "VERIFIED PYQ",
    "question": "Explain the various cases of node deletion in B- tree.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q5 a)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q5 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u5-t2",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q5b",
    "subjectId": "ads",
    "unitId": "ads-u5",
    "label": "VERIFIED PYQ",
    "question": "Build B+ tree of order 4 for the following data: 1, 3, 5, 7, 9, 2, 4, 6, 8, 10.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q5 b)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q5 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u5-t3",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q6a",
    "subjectId": "ads",
    "unitId": "ads-u5",
    "label": "VERIFIED PYQ",
    "question": "Construct a B tree of order 3 for following data: 10, 34, 78, 45, 123, 341, 234, 167, 159, 52.83",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q6 a)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q6 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u5-t2",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd25-q6c",
    "subjectId": "ads",
    "unitId": "ads-u5",
    "label": "VERIFIED PYQ",
    "question": "What are multiway search trees? Explain its need and applications.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q6 c)",
    "sources": [
      {
        "name": "[6582]-36 Data Structures and Algorithms (210252) — Nov/Dec 2025 End-sem, Q6 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u5-t1",
    "marks": 5,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-mj25-q1a",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "REPEATED PYQ",
    "question": "Define the following terms : i) Complete Graph ii) Connected Graph iii) Subgraph",
    "session": "May/June 2025 End-sem",
    "questionNo": "Q1 a)",
    "sources": [
      {
        "name": "[6402]-41 Data Structures and Algorithms (210252) — May/June 2025 End-sem, Q1 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      },
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q2 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t1",
    "marks": 6,
    "year": 2025,
    "answer": "**i) Complete graph** — an undirected graph in which every pair of distinct vertices is joined by an edge. A complete graph on *n* vertices (Kₙ) has **n(n − 1)/2** edges.\n\n**ii) Connected graph** — an undirected graph in which there is a path between every pair of vertices (no vertex is isolated from the rest).\n\n**iii) Subgraph** — a graph G′ = (V′, E′) is a subgraph of G = (V, E) if V′ ⊆ V and E′ ⊆ E, and every edge in E′ joins vertices that are in V′.\n\nDraw a small example for each: K₄ (4 vertices, 6 edges); a connected graph on 4 vertices; and a subgraph formed by taking 3 of its vertices and the edges between them.",
    "simplified": "Complete = everyone is directly connected to everyone. Connected = you can reach anyone from anyone, maybe through others. Subgraph = a piece cut out of a bigger graph."
  },
  {
    "id": "sppu-dsa19-mj25-q1b",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Write a pseudo C/C++ code for depth traversal of graph represented using adjacency matrix.",
    "session": "May/June 2025 End-sem",
    "questionNo": "Q1 b)",
    "sources": [
      {
        "name": "[6402]-41 Data Structures and Algorithms (210252) — May/June 2025 End-sem, Q1 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t4",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-mj25-q1c",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Find MST for the following graph using Prim's algorithm. Show various steps. [graph figure]",
    "session": "May/June 2025 End-sem",
    "questionNo": "Q1 c)",
    "sources": [
      {
        "name": "[6402]-41 Data Structures and Algorithms (210252) — May/June 2025 End-sem, Q1 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t5",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-mj25-q2a",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Write an algorithm for BFS traversal of graph.",
    "session": "May/June 2025 End-sem",
    "questionNo": "Q2 a)",
    "sources": [
      {
        "name": "[6402]-41 Data Structures and Algorithms (210252) — May/June 2025 End-sem, Q2 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t4",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-mj25-q2b",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Give difference between Prim's and Kruskal's algorithm.",
    "session": "May/June 2025 End-sem",
    "questionNo": "Q2 b)",
    "sources": [
      {
        "name": "[6402]-41 Data Structures and Algorithms (210252) — May/June 2025 End-sem, Q2 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t6",
    "marks": 6,
    "year": 2025,
    "answer": "| Point | Prim's algorithm | Kruskal's algorithm |\n|---|---|---|\n| Approach | Grows **one tree** from a start vertex | Adds edges in sorted order; builds a **forest** that merges into one tree |\n| Edge choice | Cheapest edge leaving the current tree | Globally cheapest edge that does not form a cycle |\n| Cycle check | Not needed (only joins a new vertex) | Needed — usually with Union-Find (disjoint sets) |\n| Needs sorting? | No (uses a priority queue / min-key array) | Yes, all edges sorted by weight |\n| Complexity | O(V²) with matrix; O(E log V) with binary heap | O(E log E) |\n| Best for | Dense graphs | Sparse graphs |\n| Intermediate result | Always a connected tree | May be disconnected (forest) |\n\nBoth are **greedy** and both give a minimum spanning tree with V − 1 edges for a connected weighted graph."
  },
  {
    "id": "sppu-dsa19-mj25-q2c",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "What is topological sorting? Find topological sorting of given graph. [graph figure]",
    "session": "May/June 2025 End-sem",
    "questionNo": "Q2 c)",
    "sources": [
      {
        "name": "[6402]-41 Data Structures and Algorithms (210252) — May/June 2025 End-sem, Q2 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026. This question is outside the PCC-252-CSC topic list, so it is attached to the unit only.",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-mj25-q3a",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Build AVL tree for following input: A,Z,B,Y,C,X,D,U,E. Show balance factor of all nodes and name rotation in each step.",
    "session": "May/June 2025 End-sem",
    "questionNo": "Q3 a)",
    "sources": [
      {
        "name": "[6402]-41 Data Structures and Algorithms (210252) — May/June 2025 End-sem, Q3 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t4",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-mj25-q3b",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Explain static and dynamic tree tables with suitable example.",
    "session": "May/June 2025 End-sem",
    "questionNo": "Q3 b)",
    "sources": [
      {
        "name": "[6402]-41 Data Structures and Algorithms (210252) — May/June 2025 End-sem, Q3 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t1",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-mj25-q3c",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Explain with example Red Black tree.",
    "session": "May/June 2025 End-sem",
    "questionNo": "Q3 c)",
    "sources": [
      {
        "name": "[6402]-41 Data Structures and Algorithms (210252) — May/June 2025 End-sem, Q3 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t5",
    "marks": 5,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-mj25-q4a",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Write functions for LL and LR rotation with respect to AVL tree.",
    "session": "May/June 2025 End-sem",
    "questionNo": "Q4 a)",
    "sources": [
      {
        "name": "[6402]-41 Data Structures and Algorithms (210252) — May/June 2025 End-sem, Q4 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t4",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-mj25-q4b",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Explain with example K dimensional tree.",
    "session": "May/June 2025 End-sem",
    "questionNo": "Q4 b)",
    "sources": [
      {
        "name": "[6402]-41 Data Structures and Algorithms (210252) — May/June 2025 End-sem, Q4 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t7",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-mj25-q4c",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Construct AVL tree for following data: 15,20,24,10,13,7,30,36,25",
    "session": "May/June 2025 End-sem",
    "questionNo": "Q4 c)",
    "sources": [
      {
        "name": "[6402]-41 Data Structures and Algorithms (210252) — May/June 2025 End-sem, Q4 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t4",
    "marks": 5,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-mj25-q5a",
    "subjectId": "ads",
    "unitId": "ads-u5",
    "label": "VERIFIED PYQ",
    "question": "Write an algorithm to delete data from B Tree. Create B tree of order 3 of following data 78, 21, 14, 11, 97, 85, 74, 63, 45, 42, 57, 20, 16, 19.",
    "session": "May/June 2025 End-sem",
    "questionNo": "Q5 a)",
    "sources": [
      {
        "name": "[6402]-41 Data Structures and Algorithms (210252) — May/June 2025 End-sem, Q5 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u5-t2",
    "marks": 10,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-mj25-q6a",
    "subjectId": "ads",
    "unitId": "ads-u5",
    "label": "VERIFIED PYQ",
    "question": "Create B+tree of orders 5 of following data 5,30,50, 110, 80, 40, 10, 120, 60, 20, 70, 100, 35, 90. Perform deletion of values 90 and then 100",
    "session": "May/June 2025 End-sem",
    "questionNo": "Q6 a)",
    "sources": [
      {
        "name": "[6402]-41 Data Structures and Algorithms (210252) — May/June 2025 End-sem, Q6 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u5-t3",
    "marks": 10,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-nd24-q1a",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Using Kruskal's algorithm, construct minimum spanning tree for the following graph. [graph figure]",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q1 a)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q1 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t6",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-nd24-q1b",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Write an algorithm for traversing Graphs BFS and DFS.",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q1 b)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q1 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t4",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-nd24-q1c",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Write in brief about adjacency multilist. Build adjacency multilist for the following graph. [graph figure]",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q1 c)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q1 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t2",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-nd24-q2a",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Find the minimum spanning tree using Prim's method for the graph given below with A as the root. [graph figure]",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q2 a)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q2 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t5",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-nd24-q2b",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "What does Floyd Warshall Algorithm compute? Which approach is used by it for computation? Write pseudo C/C++ code for the same.",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q2 b)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q2 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t8",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-nd24-q3a",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Construct the AVL tree by inserting numbers from 11 to 18.",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q3 a)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q3 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t4",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-nd24-q3b",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Explain following terms with respect to height balance tree: LL, LR, RR.",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q3 b)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q3 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t4",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-nd24-q3c",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Elaborate the concept of Splay Tree and K Dimension Tree.",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q3 c)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q3 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t8",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-nd24-q4a",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "What is OBST? How dynamic programming is used in OBST to reduce time complexity? What are the advantages of OBST?",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q4 a)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q4 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t3",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-nd24-q4b",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "What is symbol table? Describe static tree table and dynamic tree table with example.",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q4 b)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q4 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t1",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-nd24-q4c",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Elaborate the concept of AA tree and Red Black tree.",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q4 c)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q4 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t6",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-nd24-q5a",
    "subjectId": "ads",
    "unitId": "ads-u5",
    "label": "REPEATED PYQ",
    "question": "What is B+ tree? Construct B+ tree of order 3 for the following data: F, S, Q, K, C, L, H, T, V, W, M, R",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q5 a)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q5 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      },
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q6 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "Wording differs slightly between papers: Nov/Dec 2024 asks \"What is B+ tree? Construct B+ tree of order 3…\"; May/June 2024 asks \"Build B+ tree of order 3…\". From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u5-t3",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-nd24-q6a",
    "subjectId": "ads",
    "unitId": "ads-u5",
    "label": "VERIFIED PYQ",
    "question": "Construct a B tree of order 4 by inserting the following numbers 10, 34, 78, 45, 123, 341, 234, 167, 159, 52, 83",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q6 a)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q6 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u5-t2",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-nd24-q6b",
    "subjectId": "ads",
    "unitId": "ads-u5",
    "label": "VERIFIED PYQ",
    "question": "Write a brief remark about indexing techniques and multiway trees.",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q6 b)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q6 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u5-t1",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-nd24-q6c",
    "subjectId": "ads",
    "unitId": "ads-u5",
    "label": "VERIFIED PYQ",
    "question": "Write steps for insertion of a node in B+ Tree. Give example.",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q6 c)",
    "sources": [
      {
        "name": "[6352]-36 Data Structures & Algorithms (210252) — Nov/Dec 2024 End-sem, Q6 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_nov_dec_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u5-t3",
    "marks": 5,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-mj24-q1a",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Elaborate following terminologies : i) Graph ii) Adjacency List iii) Adjacency Matrix",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q1 a)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q1 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t2",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-mj24-q1b",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Differentiate between tree and graph.",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q1 b)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q1 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t1",
    "marks": 6,
    "year": 2024,
    "answer": "| Point | Tree | Graph |\n|---|---|---|\n| Definition | Connected acyclic graph with a hierarchy | Set of vertices V and edges E, any connections |\n| Root | Exactly one root | No root concept |\n| Cycles | Not allowed | Allowed |\n| Edges | Exactly n − 1 edges for n nodes | Any number, 0 to n(n − 1)/2 (undirected, simple) |\n| Path between two nodes | Exactly one | Zero, one or many |\n| Parent–child | Every node except root has one parent | No parent–child relation |\n| Traversal | Preorder, inorder, postorder, level order | BFS, DFS |\n| Example | File system, organisation chart | Road map, computer network |\n\nA tree is a special case of a graph: every tree is a graph, but not every graph is a tree."
  },
  {
    "id": "sppu-dsa19-mj24-q1c",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Write pseudo code for Floyd-Warshall algorithm.",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q1 c)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q1 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t8",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-mj24-q2a",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Find the shortest path using Dijkstra's algorithm. Write all the sequence of steps used in algorithms. [graph figure]",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q2 a)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q2 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t7",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-mj24-q2b",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Write Prim's algorithm to find minimum spanning tree.",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q2 b)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q2 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t5",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-mj24-q2c",
    "subjectId": "ads",
    "unitId": "ads-u2",
    "label": "VERIFIED PYQ",
    "question": "Write the applications of : i) Graph ii) BFS iii) DFS",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q2 c)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q2 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u2-t4",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-mj24-q3a",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Explain following terms w.r.t. symbol table : i) Insert & lookup operations ii) Advantages iii) Disadvantages",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q3 a)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q3 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t1",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-mj24-q3b",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Construct an AVL tree having the following elements : H, I, J, B, A, E, C, F, D, G",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q3 b)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q3 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t4",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-mj24-q3c",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Insert 15, 10, 17, 7 in splay tree.",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q3 c)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q3 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t8",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-mj24-q4a",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "What is the need of AA tree? List the five invariants that AA tree must satisfy.",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q4 a)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q4 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t6",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-mj24-q4b",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Who developed K-D tree? What is the purpose of K-D tree? Insert step by step (7, 8), (12, 3), (14, 1), (4, 12), (9, 1), (2, 7) and (10, 19) into K-D tree.",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q4 b)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q4 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t7",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-mj24-q4c",
    "subjectId": "ads",
    "unitId": "ads-u4",
    "label": "VERIFIED PYQ",
    "question": "Show the balanced AVL tree after deletion of mentioned node : i) Delete 30 ii) Delete 55 iii) Delete 60 [tree figure]",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q4 c)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q4 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u4-t4",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-mj24-q5b",
    "subjectId": "ads",
    "unitId": "ads-u5",
    "label": "VERIFIED PYQ",
    "question": "Construct a B-Tree of order 3 for following data : 50, 30, 21, 90, 10, 13, 20, 70, 25, 92, 80.",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q5 b)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q5 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u5-t2",
    "marks": 6,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-mj24-q5c",
    "subjectId": "ads",
    "unitId": "ads-u5",
    "label": "VERIFIED PYQ",
    "question": "Why B+ tree? List its properties and advantages.",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q5 c)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q5 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u5-t3",
    "marks": 5,
    "year": 2024
  },
  {
    "id": "sppu-dsa19-mj24-q6c",
    "subjectId": "ads",
    "unitId": "ads-u5",
    "label": "VERIFIED PYQ",
    "question": "What is difference between B and B+ tree?",
    "session": "May/June 2024 End-sem",
    "questionNo": "Q6 c)",
    "sources": [
      {
        "name": "[6261]-36 Data Structures and Algorithms (210252) — May/June 2024 End-sem, Q6 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/endsem_may_jun_2024_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u5-t3",
    "marks": 5,
    "year": 2024,
    "answer": "| Point | B-tree | B+ tree |\n|---|---|---|\n| Where data/records are stored | In internal **and** leaf nodes | Only in **leaf** nodes |\n| Internal nodes | Keys + data | Keys only (act as an index) |\n| Duplicate keys | Each key appears once | Separator keys repeat in leaves |\n| Leaf linking | Leaves not linked | Leaves linked as a **sequential list** |\n| Range queries | Slower — need tree traversal | Fast — walk along the linked leaves |\n| Search ends | Can stop at an internal node | Always reaches a leaf |\n| Fan-out | Lower (data takes space) | Higher (internal nodes store only keys), so the tree is shorter |\n| Used in | Some file systems | Database indexes (e.g. MySQL InnoDB), file systems |"
  },
  {
    "id": "sppu-dsa19-is26-q1a",
    "subjectId": "ads",
    "unitId": "ads-u3",
    "label": "VERIFIED PYQ",
    "question": "For the given set of values. 11, 33, 20, 88, 79, 98, 44, 68, 66, 22 Create a hash table with size 10 and resolve collision using chaining with replacement. Use the modulus Hash function. (key % size.)",
    "session": "March/April 2026 In-sem",
    "questionNo": "Q1 a)",
    "sources": [
      {
        "name": "APR-26/SE/Insem-261 Data Structures and Algorithms (210252)(Insem) — March/April 2026 In-sem, Q1 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2026_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u3-t5",
    "marks": 6,
    "year": 2026
  },
  {
    "id": "sppu-dsa19-is26-q1b",
    "subjectId": "ads",
    "unitId": "ads-u3",
    "label": "VERIFIED PYQ",
    "question": "Insert the keys 9, 19, 29, 39, 49, 59, 71 into the Hash Table of size 10. Resolve all collisions using Quadratic probing where hash-function is h(k). h(k) = k mod 10",
    "session": "March/April 2026 In-sem",
    "questionNo": "Q1 b)",
    "sources": [
      {
        "name": "APR-26/SE/Insem-261 Data Structures and Algorithms (210252)(Insem) — March/April 2026 In-sem, Q1 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2026_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u3-t5",
    "marks": 5,
    "year": 2026
  },
  {
    "id": "sppu-dsa19-is26-q1c",
    "subjectId": "ads",
    "unitId": "ads-u3",
    "label": "VERIFIED PYQ",
    "question": "Write difference between separate chaining and open addressing.",
    "session": "March/April 2026 In-sem",
    "questionNo": "Q1 c)",
    "sources": [
      {
        "name": "APR-26/SE/Insem-261 Data Structures and Algorithms (210252)(Insem) — March/April 2026 In-sem, Q1 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2026_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u3-t5",
    "marks": 4,
    "year": 2026,
    "answer": "| Point | Separate chaining | Open addressing |\n|---|---|---|\n| Where colliding keys go | A linked list (chain) at that slot | Another free slot inside the same table (probing) |\n| Extra memory | Pointers for chain nodes | None outside the table |\n| Load factor α | Can exceed 1 | Must stay ≤ 1 (keep well below 1) |\n| Deletion | Easy — remove from list | Tricky — needs a \"deleted\" marker |\n| Clustering | No clustering | Primary/secondary clustering possible |\n| Probing methods | Not applicable | Linear, quadratic, double hashing |"
  },
  {
    "id": "sppu-dsa19-is26-q2a",
    "subjectId": "ads",
    "unitId": "ads-u3",
    "label": "VERIFIED PYQ",
    "question": "Solve the following example using extendible hashing. Elements: 28,4,19,1,22,16,12,0,5,7 & Bucket Size: 3",
    "session": "March/April 2026 In-sem",
    "questionNo": "Q2 a)",
    "sources": [
      {
        "name": "APR-26/SE/Insem-261 Data Structures and Algorithms (210252)(Insem) — March/April 2026 In-sem, Q2 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2026_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026. This question is outside the PCC-252-CSC topic list, so it is attached to the unit only.",
    "marks": 6,
    "year": 2026
  },
  {
    "id": "sppu-dsa19-is26-q2b",
    "subjectId": "ads",
    "unitId": "ads-u3",
    "label": "VERIFIED PYQ",
    "question": "Construct hash table of size 10 using linear probing without replacement strategy for collision resolution. The hash function is h(x)=x%10. Consider slot per bucket is 1. 31, 3, 4, 21, 61, 6, 71, 8, 9, 25.",
    "session": "March/April 2026 In-sem",
    "questionNo": "Q2 b)",
    "sources": [
      {
        "name": "APR-26/SE/Insem-261 Data Structures and Algorithms (210252)(Insem) — March/April 2026 In-sem, Q2 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2026_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u3-t5",
    "marks": 5,
    "year": 2026
  },
  {
    "id": "sppu-dsa19-is26-q3a",
    "subjectId": "ads",
    "unitId": "ads-u1",
    "label": "VERIFIED PYQ",
    "question": "Write an algorithm for recursive and non-recursive postorder traversal of binary tree and give suitable example.",
    "session": "March/April 2026 In-sem",
    "questionNo": "Q3 a)",
    "sources": [
      {
        "name": "APR-26/SE/Insem-261 Data Structures and Algorithms (210252)(Insem) — March/April 2026 In-sem, Q3 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2026_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u1-t5",
    "marks": 6,
    "year": 2026
  },
  {
    "id": "sppu-dsa19-is26-q3c",
    "subjectId": "ads",
    "unitId": "ads-u1",
    "label": "VERIFIED PYQ",
    "question": "From the given traversals construct the binary tree. Pre-order: G, B, Q, A, C, K, F, P, D, E, R, H In-order: Q, B, K, C, F, A, G, P, E, D, H, R",
    "session": "March/April 2026 In-sem",
    "questionNo": "Q3 c)",
    "sources": [
      {
        "name": "APR-26/SE/Insem-261 Data Structures and Algorithms (210252)(Insem) — March/April 2026 In-sem, Q3 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2026_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u1-t5",
    "marks": 4,
    "year": 2026
  },
  {
    "id": "sppu-dsa19-is26-q4a",
    "subjectId": "ads",
    "unitId": "ads-u1",
    "label": "VERIFIED PYQ",
    "question": "Write an algorithm to delete node from BST with example.",
    "session": "March/April 2026 In-sem",
    "questionNo": "Q4 a)",
    "sources": [
      {
        "name": "APR-26/SE/Insem-261 Data Structures and Algorithms (210252)(Insem) — March/April 2026 In-sem, Q4 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2026_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u1-t6",
    "marks": 6,
    "year": 2026
  },
  {
    "id": "sppu-dsa19-is26-q4b",
    "subjectId": "ads",
    "unitId": "ads-u1",
    "label": "VERIFIED PYQ",
    "question": "Explain the storage representation of a binary tree with the following example. [tree figure]",
    "session": "March/April 2026 In-sem",
    "questionNo": "Q4 b)",
    "sources": [
      {
        "name": "APR-26/SE/Insem-261 Data Structures and Algorithms (210252)(Insem) — March/April 2026 In-sem, Q4 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2026_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u1-t2",
    "marks": 5,
    "year": 2026
  },
  {
    "id": "sppu-dsa19-is26-q4c",
    "subjectId": "ads",
    "unitId": "ads-u1",
    "label": "VERIFIED PYQ",
    "question": "Explain Binary Search Tree. Construct Binary Search Tree(BST) for the following : J, R, D, G, T, E, M, H, P, A, F, Q.",
    "session": "March/April 2026 In-sem",
    "questionNo": "Q4 c)",
    "sources": [
      {
        "name": "APR-26/SE/Insem-261 Data Structures and Algorithms (210252)(Insem) — March/April 2026 In-sem, Q4 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2026_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u1-t6",
    "marks": 4,
    "year": 2026
  },
  {
    "id": "sppu-dsa19-is25-q1a",
    "subjectId": "ads",
    "unitId": "ads-u3",
    "label": "VERIFIED PYQ",
    "question": "Construct a hash table to insert following data in hash table. Use quadratic probing for collision resolution. Hash function key% 10. Consider one slot per bucket. Elements: 13, 48, 25, 33, 55, 72, 147, 43 Calculate the average number of comparisons.",
    "session": "March 2025 In-sem",
    "questionNo": "Q1 a)",
    "sources": [
      {
        "name": "[6409]-221 Data Structures and Algorithms (210252) (Insem) — March 2025 In-sem, Q1 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u3-t5",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-is25-q1b",
    "subjectId": "ads",
    "unitId": "ads-u3",
    "label": "VERIFIED PYQ",
    "question": "Explain the folding method of hashing with examples.",
    "session": "March 2025 In-sem",
    "questionNo": "Q1 b)",
    "sources": [
      {
        "name": "[6409]-221 Data Structures and Algorithms (210252) (Insem) — March 2025 In-sem, Q1 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u3-t4",
    "marks": 5,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-is25-q1c",
    "subjectId": "ads",
    "unitId": "ads-u3",
    "label": "VERIFIED PYQ",
    "question": "Explain the terms Key density and load density. Calculate the load density for the hash table with 20 slots, that stores 1000 elements",
    "session": "March 2025 In-sem",
    "questionNo": "Q1 c)",
    "sources": [
      {
        "name": "[6409]-221 Data Structures and Algorithms (210252) (Insem) — March 2025 In-sem, Q1 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u3-t1",
    "marks": 4,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-is25-q2a",
    "subjectId": "ads",
    "unitId": "ads-u3",
    "label": "VERIFIED PYQ",
    "question": "Consider the hash table with 9 buckets. The hash function is h(K)=k mod table size. The collision is resolved by chaining using replacement. The following keys are inserted in the order: 5, 37, 19, 24, 29, 23, 48, and 17. Calculate the maximum chain length.",
    "session": "March 2025 In-sem",
    "questionNo": "Q2 a)",
    "sources": [
      {
        "name": "[6409]-221 Data Structures and Algorithms (210252) (Insem) — March 2025 In-sem, Q2 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u3-t5",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-is25-q2c",
    "subjectId": "ads",
    "unitId": "ads-u3",
    "label": "VERIFIED PYQ",
    "question": "Compare static hashing and extendible hashing.",
    "session": "March 2025 In-sem",
    "questionNo": "Q2 c)",
    "sources": [
      {
        "name": "[6409]-221 Data Structures and Algorithms (210252) (Insem) — March 2025 In-sem, Q2 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026. This question is outside the PCC-252-CSC topic list, so it is attached to the unit only.",
    "marks": 4,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-is25-q3b",
    "subjectId": "ads",
    "unitId": "ads-u1",
    "label": "VERIFIED PYQ",
    "question": "Write an algorithm for non recursive post order traversal of binary tree.",
    "session": "March 2025 In-sem",
    "questionNo": "Q3 b)",
    "sources": [
      {
        "name": "[6409]-221 Data Structures and Algorithms (210252) (Insem) — March 2025 In-sem, Q3 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u1-t5",
    "marks": 5,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-is25-q3c",
    "subjectId": "ads",
    "unitId": "ads-u1",
    "label": "VERIFIED PYQ",
    "question": "Explain how to convert general tree to binary tree with example.",
    "session": "March 2025 In-sem",
    "questionNo": "Q3 c)",
    "sources": [
      {
        "name": "[6409]-221 Data Structures and Algorithms (210252) (Insem) — March 2025 In-sem, Q3 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u1-t4",
    "marks": 4,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-is25-q4a",
    "subjectId": "ads",
    "unitId": "ads-u1",
    "label": "VERIFIED PYQ",
    "question": "Construct a binary tree from its given preorder traversal PQSXYTRUV and postorder traversal XYSTQUVRP and apply inorder traversal to it.",
    "session": "March 2025 In-sem",
    "questionNo": "Q4 a)",
    "sources": [
      {
        "name": "[6409]-221 Data Structures and Algorithms (210252) (Insem) — March 2025 In-sem, Q4 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u1-t5",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-is25-q4b",
    "subjectId": "ads",
    "unitId": "ads-u1",
    "label": "VERIFIED PYQ",
    "question": "Write an algorithm to delete a node from binary search tree.",
    "session": "March 2025 In-sem",
    "questionNo": "Q4 b)",
    "sources": [
      {
        "name": "[6409]-221 Data Structures and Algorithms (210252) (Insem) — March 2025 In-sem, Q4 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u1-t6",
    "marks": 5,
    "year": 2025
  },
  {
    "id": "sppu-dsa19-is25-q4c",
    "subjectId": "ads",
    "unitId": "ads-u1",
    "label": "VERIFIED PYQ",
    "question": "Explain threaded binary tree with example and state its advantages.",
    "session": "March 2025 In-sem",
    "questionNo": "Q4 c)",
    "sources": [
      {
        "name": "[6409]-221 Data Structures and Algorithms (210252) (Insem) — March 2025 In-sem, Q4 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/se/2019_pattern/data_structures_and_algorithms_ce/insem_mar_2025_ce_dsac_2019p.pdf",
        "paperCourse": "210252 Data Structures and Algorithms (2019 pattern)"
      }
    ],
    "note": "From the SPPU 2019-pattern paper for 210252 Data Structures and Algorithms, the predecessor of PCC-252-CSC with overlapping units. No PCC-252-CSC paper was available online as of Dec 2026.",
    "topicId": "ads-u1-t7",
    "marks": 4,
    "year": 2025
  }
];
