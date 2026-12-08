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
 *  - DBMS (added 2026-12-08): no PCC-251-CSC paper exists yet. Questions come from four SPPU papers for
 *    310241 Database Management Systems (2019 pattern, TE Computer): end-sem Nov/Dec 2024, May/Jun 2025,
 *    Nov/Dec 2025 and in-sem Aug 2025. Recovery, timestamp, distributed and XML questions were left out.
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
  },
  {
    "id": "sppu-dbms-es-nd2025-q1a",
    "subjectId": "dbms",
    "unitId": "dbms-u3",
    "label": "VERIFIED PYQ",
    "question": "What is functional dependency? Explain its use in database design. Consider the following schema. Student (RollNo, Branch_Code, Marks_Obtained, Exam_Name, Total_Marks) Identify the functional dependencies and check whether the given schema is in 3NF or not. If not justify and convert the schema into 3NF.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q1 a)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2025 ([6583]-42) — Nov-Dec 2025 endsem, Q1 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u3-t5",
    "marks": 8,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-nd2025-q1b",
    "subjectId": "dbms",
    "unitId": "dbms-u3",
    "label": "REPEATED PYQ",
    "question": "Elaborate the significance of codd's rule. Explain 12 rules proposed by codd's.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q1 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2025 ([6583]-42) — Nov-Dec 2025 endsem, Q1 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      },
      {
        "name": "SPPU TE DBMS End-Sem May-Jun 2025 ([6403]-35) — May-Jun 2025 endsem, Q1 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_may_jun_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      },
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2024 ([6353]-35) — Nov-Dec 2024 endsem, Q2 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2024_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u3-t1",
    "marks": 9,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-nd2025-q2a",
    "subjectId": "dbms",
    "unitId": "dbms-u3",
    "label": "VERIFIED PYQ",
    "question": "What is decomposition? Explain the desirable properties of decomposition? Consider the relation F (FN, PN, C, D) with the following Functional Dependencies : FD1: FN, PN ->C FD2: C ->D FD3: D -> F If F is decomposed into Fl(FN, PN ,C) and F2(C, D). Check decomposition is lossless or lossy?",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q2 a)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2025 ([6583]-42) — Nov-Dec 2025 endsem, Q2 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u3-t4",
    "marks": 8,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-nd2025-q2b",
    "subjectId": "dbms",
    "unitId": "dbms-u3",
    "label": "VERIFIED PYQ",
    "question": "Explain why database normalization is required for good relational database design. Explain with example requirements of different normal forms like 1NF, 2NF and 3NF.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q2 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2025 ([6583]-42) — Nov-Dec 2025 endsem, Q2 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u3-t5",
    "marks": 9,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-nd2025-q3a",
    "subjectId": "dbms",
    "unitId": "dbms-u4",
    "label": "VERIFIED PYQ",
    "question": "What is conflict serializability? Check following schedule is conflict serializable or not? Also, explain the concept of conflict equivalent schedule. [Schedule of T1-T4 with operations R(X), R(Z), W(X), R(Y), W(Y), W(X), W(Y), W(Z) given in paper; column alignment not recoverable from PDF text.]",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q3 a)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2025 ([6583]-42) — Nov-Dec 2025 endsem, Q3 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u4-t2",
    "marks": 9,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-nd2025-q3b",
    "subjectId": "dbms",
    "unitId": "dbms-u4",
    "label": "REPEATED PYQ",
    "question": "When do deadlocks happen, how to prevent them, and how to recover if deadlock takes place?",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q3 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2025 ([6583]-42) — Nov-Dec 2025 endsem, Q3 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      },
      {
        "name": "SPPU TE DBMS End-Sem May-Jun 2025 ([6403]-35) — May-Jun 2025 endsem, Q3 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_may_jun_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      },
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2024 ([6353]-35) — Nov-Dec 2024 endsem, Q4 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2024_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u4-t5",
    "marks": 9,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-nd2025-q4b",
    "subjectId": "dbms",
    "unitId": "dbms-u4",
    "label": "VERIFIED PYQ",
    "question": "Explain two phase locking protocol. Consider the following two transactions : T31: read(A); read(B); if A = 0 then B:=B+1; Write (B) T32: read(B); read(A); if B=0 then A: =A+1; write (A). Add lock and unlock instructions to transactions T31 and T32, so that they observe the two phase locking protocol. Can the execution of these transactions result in a deadlock?",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q4 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2025 ([6583]-42) — Nov-Dec 2025 endsem, Q4 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u4-t5",
    "marks": 9,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-nd2025-q5a",
    "subjectId": "dbms",
    "unitId": "dbms-u5",
    "label": "VERIFIED PYQ",
    "question": "State and explain the concept of CAP theorem and BASE properties with example.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q5 a)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2025 ([6583]-42) — Nov-Dec 2025 endsem, Q5 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u5-t3",
    "marks": 9,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-nd2025-q5b",
    "subjectId": "dbms",
    "unitId": "dbms-u5",
    "label": "REPEATED PYQ",
    "question": "Explain the NOSQL database types with examples and write down the real time applications.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q5 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2025 ([6583]-42) — Nov-Dec 2025 endsem, Q5 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      },
      {
        "name": "SPPU TE DBMS End-Sem May-Jun 2025 ([6403]-35) — May-Jun 2025 endsem, Q5 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_may_jun_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u5-t1",
    "marks": 8,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-nd2025-q6a",
    "subjectId": "dbms",
    "unitId": "dbms-u5",
    "label": "REPEATED PYQ",
    "question": "Explain Structured, Semi-structured and Unstructured data types with examples.",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q6 a)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2025 ([6583]-42) — Nov-Dec 2025 endsem, Q6 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      },
      {
        "name": "SPPU TE DBMS End-Sem May-Jun 2025 ([6403]-35) — May-Jun 2025 endsem, Q6 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_may_jun_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      },
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2024 ([6353]-35) — Nov-Dec 2024 endsem, Q6 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2024_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u5-t1",
    "marks": 9,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-nd2025-q6b",
    "subjectId": "dbms",
    "unitId": "dbms-u5",
    "label": "VERIFIED PYQ",
    "question": "Describe the following operations with MongoDB syntax : i) Map- Reduce ii) Aggregation pipeline",
    "session": "Nov/Dec 2025 End-sem",
    "questionNo": "Q6 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2025 ([6583]-42) — Nov-Dec 2025 endsem, Q6 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u5-t5",
    "marks": 8,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-mj2025-q1a",
    "subjectId": "dbms",
    "unitId": "dbms-u3",
    "label": "VERIFIED PYQ",
    "question": "What is the impact of insert, update and delete anomaly on overall design of database? How normalization is used to remove these anomalies?",
    "session": "May/Jun 2025 End-sem",
    "questionNo": "Q1 a)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem May-Jun 2025 ([6403]-35) — May-Jun 2025 endsem, Q1 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_may_jun_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u3-t3",
    "marks": 8,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-mj2025-q2a",
    "subjectId": "dbms",
    "unitId": "dbms-u3",
    "label": "VERIFIED PYQ",
    "question": "What are the desirable properties of decomposition? Explain it with example.",
    "session": "May/Jun 2025 End-sem",
    "questionNo": "Q2 a)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem May-Jun 2025 ([6403]-35) — May-Jun 2025 endsem, Q2 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_may_jun_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u3-t4",
    "marks": 8,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-mj2025-q2b",
    "subjectId": "dbms",
    "unitId": "dbms-u3",
    "label": "VERIFIED PYQ",
    "question": "Explain partial, full and transitive dependency with examples.",
    "session": "May/Jun 2025 End-sem",
    "questionNo": "Q2 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem May-Jun 2025 ([6403]-35) — May-Jun 2025 endsem, Q2 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_may_jun_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u3-t4",
    "marks": 9,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-mj2025-q4a",
    "subjectId": "dbms",
    "unitId": "dbms-u4",
    "label": "VERIFIED PYQ",
    "question": "What is conflict serializability? How to check schedule is conflict serializable schedule? Explain with one example.",
    "session": "May/Jun 2025 End-sem",
    "questionNo": "Q4 a)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem May-Jun 2025 ([6403]-35) — May-Jun 2025 endsem, Q4 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_may_jun_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u4-t2",
    "marks": 9,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-mj2025-q4b",
    "subjectId": "dbms",
    "unitId": "dbms-u4",
    "label": "VERIFIED PYQ",
    "question": "Explain two phase locking protocol. Consider the following two transactions. T1 : read (A); read (B); if A = 0 then B : = B + 1; Write (B). T2 : read (B); read (A); if B = 0 then A : = A + 1; Write (A). Add lock and unlock instructions to transactions T1 and T2, so that they observe the two phase locking protocol. Can the execution of these transactions result in a deadlock?",
    "session": "May/Jun 2025 End-sem",
    "questionNo": "Q4 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem May-Jun 2025 ([6403]-35) — May-Jun 2025 endsem, Q4 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_may_jun_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u4-t5",
    "marks": 9,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-mj2025-q5a",
    "subjectId": "dbms",
    "unitId": "dbms-u5",
    "label": "REPEATED PYQ",
    "question": "Explain the CAP theorem referred during the development of any distributed application.",
    "session": "May/Jun 2025 End-sem",
    "questionNo": "Q5 a)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem May-Jun 2025 ([6403]-35) — May-Jun 2025 endsem, Q5 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_may_jun_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      },
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2024 ([6353]-35) — Nov-Dec 2024 endsem, Q5 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2024_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u5-t3",
    "marks": 8,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-mj2025-q6b",
    "subjectId": "dbms",
    "unitId": "dbms-u5",
    "label": "VERIFIED PYQ",
    "question": "List the different NOSQL data models. Explain following NOSQL database types with examples. i) Column-oriented ii) Document-oriented",
    "session": "May/Jun 2025 End-sem",
    "questionNo": "Q6 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem May-Jun 2025 ([6403]-35) — May-Jun 2025 endsem, Q6 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_may_jun_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u5-t1",
    "marks": 8,
    "year": 2025
  },
  {
    "id": "sppu-dbms-es-nd2024-q1a",
    "subjectId": "dbms",
    "unitId": "dbms-u3",
    "label": "VERIFIED PYQ",
    "question": "What is the impact of insert, update & delete anomaly on overall design of database? How is normalization used to remove these anomalies? Explain with suitable example.",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q1 a)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2024 ([6353]-35) — Nov-Dec 2024 endsem, Q1 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2024_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u3-t3",
    "marks": 8,
    "year": 2024
  },
  {
    "id": "sppu-dbms-es-nd2024-q1b",
    "subjectId": "dbms",
    "unitId": "dbms-u3",
    "label": "VERIFIED PYQ",
    "question": "What is functional dependency? Explain its use in database design. Consider the instance of the relation Market (MarketName, Product, Stock): (S1, Toothpaste, 14), (S1, Biscuits, 8), (S1, Shampoo, 8), (S2, Toothpaste, 30), (M1, Chocolates, 50), (M2, Cakes, 14). Identify the functional dependencies that can be found in the given instance.",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q1 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2024 ([6353]-35) — Nov-Dec 2024 endsem, Q1 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2024_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u3-t4",
    "marks": 9,
    "year": 2024
  },
  {
    "id": "sppu-dbms-es-nd2024-q2b",
    "subjectId": "dbms",
    "unitId": "dbms-u3",
    "label": "VERIFIED PYQ",
    "question": "What is decomposition? Explain the desirable properties of decomposition? Consider the relation F (FN, PN, C, D) with the following Functional Dependencies: FD1: FN, PN -> C FD2: C -> D FD3: D -> F If Fig is decomposed into F1(FN, PN, C) and F2(C, D). Check decomposition is lossless or lossy?",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q2 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2024 ([6353]-35) — Nov-Dec 2024 endsem, Q2 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2024_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u3-t4",
    "marks": 9,
    "year": 2024
  },
  {
    "id": "sppu-dbms-es-nd2024-q3b",
    "subjectId": "dbms",
    "unitId": "dbms-u4",
    "label": "VERIFIED PYQ",
    "question": "What is need of lock in DBMS? Explain shared lock and exclusive lock with the help of example.",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q3 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2024 ([6353]-35) — Nov-Dec 2024 endsem, Q3 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2024_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u4-t5",
    "marks": 9,
    "year": 2024
  },
  {
    "id": "sppu-dbms-es-nd2024-q5b",
    "subjectId": "dbms",
    "unitId": "dbms-u5",
    "label": "VERIFIED PYQ",
    "question": "Explain how NOSQL databases are different than relational databases? Describe in detail the column NOSQL data model with example.",
    "session": "Nov/Dec 2024 End-sem",
    "questionNo": "Q5 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS End-Sem Nov-Dec 2024 ([6353]-35) — Nov-Dec 2024 endsem, Q5 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/endsem_nov_dec_2024_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u5-t2",
    "marks": 9,
    "year": 2024
  },
  {
    "id": "sppu-dbms-is-aug2025-q1a",
    "subjectId": "dbms",
    "unitId": "dbms-u1",
    "label": "VERIFIED PYQ",
    "question": "For the database system to be usable, it must retrieve data efficiently. The need of efficiency has led designers to use complex data structures to represent data in the database. Developers hide this complexity from the database system users through several levels of abstraction. Explain those levels of abstraction in detail.",
    "session": "Aug 2025 In-sem",
    "questionNo": "Q1 a)",
    "sources": [
      {
        "name": "SPPU TE DBMS In-Sem Aug 2025 ([6579]-325) — Aug 2025 insem, Q1 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/insem_aug_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u1-t2",
    "marks": 5,
    "year": 2025
  },
  {
    "id": "sppu-dbms-is-aug2025-q1b",
    "subjectId": "dbms",
    "unitId": "dbms-u1",
    "label": "VERIFIED PYQ",
    "question": "What is Specialization and generalization in Extended E-R diagram? What is the difference between them? Why do we not display the difference in schema diagram?",
    "session": "Aug 2025 In-sem",
    "questionNo": "Q1 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS In-Sem Aug 2025 ([6579]-325) — Aug 2025 insem, Q1 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/insem_aug_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u1-t6",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dbms-is-aug2025-q1c",
    "subjectId": "dbms",
    "unitId": "dbms-u1",
    "label": "VERIFIED PYQ",
    "question": "Explain with example what is physical data independence. Also explain its importance.",
    "session": "Aug 2025 In-sem",
    "questionNo": "Q1 c)",
    "sources": [
      {
        "name": "SPPU TE DBMS In-Sem Aug 2025 ([6579]-325) — Aug 2025 insem, Q1 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/insem_aug_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u1-t2",
    "marks": 4,
    "year": 2025
  },
  {
    "id": "sppu-dbms-is-aug2025-q2a",
    "subjectId": "dbms",
    "unitId": "dbms-u1",
    "label": "VERIFIED PYQ",
    "question": "Draw the neat diagram of Database System Structure and explain its components in detail.",
    "session": "Aug 2025 In-sem",
    "questionNo": "Q2 a)",
    "sources": [
      {
        "name": "SPPU TE DBMS In-Sem Aug 2025 ([6579]-325) — Aug 2025 insem, Q2 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/insem_aug_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u1-t3",
    "marks": 8,
    "year": 2025
  },
  {
    "id": "sppu-dbms-is-aug2025-q2b",
    "subjectId": "dbms",
    "unitId": "dbms-u1",
    "label": "VERIFIED PYQ",
    "question": "A post office has few postmen who go every day to distribute letter. Every morning post office receives a large number of registered letters. the post office intends to create a database to keep track of these letters. i) Every letter has a sender, an origin post office from where it was sent, a destination post office to which it is to be sent, a date of registration, date of arrival at destination post office, receiver and a status. ii) Every sender has a name, an address. iii) Every receiver has a name, an address. iv) Every postman has a designated area where he delivers letters. v) The area consists of a set of streets under the jurisdiction of the post office. vi) Every street consists of a set of buildings. vii) Every building has number and may be name. It may be housing more than one family. viii) The status of the letter can be not yet taken for delivery, delivered, address not available, address not known, addressee did not accept the letter, redirected to the address of address and sent to the sender. Identify the relationship among the entities along with the mapping cardinalities, keys in the E.R. diagram. Construct appropriate tables for E-R diagram designed with above requirements",
    "session": "Aug 2025 In-sem",
    "questionNo": "Q2 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS In-Sem Aug 2025 ([6579]-325) — Aug 2025 insem, Q2 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/insem_aug_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u1-t5",
    "marks": 7,
    "year": 2025
  },
  {
    "id": "sppu-dbms-is-aug2025-q3a",
    "subjectId": "dbms",
    "unitId": "dbms-u2",
    "label": "VERIFIED PYQ",
    "question": "Consider the following schemas Emp(Emp_no, Emp_name, Dept_no) Dept(Dept_no, Dept_name) Address(Dept_name, Dept_location) Write SQL queries for the following i) Display the location of department where employee 'Ram' is working. ii) Create a view to store total no of employees working in each department in ascending order iii) Find the name of the department in which no employee is working.",
    "session": "Aug 2025 In-sem",
    "questionNo": "Q3 a)",
    "sources": [
      {
        "name": "SPPU TE DBMS In-Sem Aug 2025 ([6579]-325) — Aug 2025 insem, Q3 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/insem_aug_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u2-t3",
    "marks": 6,
    "year": 2025
  },
  {
    "id": "sppu-dbms-is-aug2025-q3b",
    "subjectId": "dbms",
    "unitId": "dbms-u3",
    "label": "VERIFIED PYQ",
    "question": "Explain the concept of Referential and Entity Integrity constraint with example.",
    "session": "Aug 2025 In-sem",
    "questionNo": "Q3 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS In-Sem Aug 2025 ([6579]-325) — Aug 2025 insem, Q3 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/insem_aug_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u3-t2",
    "marks": 5,
    "year": 2025
  },
  {
    "id": "sppu-dbms-is-aug2025-q3c",
    "subjectId": "dbms",
    "unitId": "dbms-u2",
    "label": "VERIFIED PYQ",
    "question": "Explain cursor in SQL with example.",
    "session": "Aug 2025 In-sem",
    "questionNo": "Q3 c)",
    "sources": [
      {
        "name": "SPPU TE DBMS In-Sem Aug 2025 ([6579]-325) — Aug 2025 insem, Q3 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/insem_aug_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u2-t8",
    "marks": 4,
    "year": 2025
  },
  {
    "id": "sppu-dbms-is-aug2025-q4a",
    "subjectId": "dbms",
    "unitId": "dbms-u2",
    "label": "VERIFIED PYQ",
    "question": "What is trigger? How to create it? Discuss various types of triggers.",
    "session": "Aug 2025 In-sem",
    "questionNo": "Q4 a)",
    "sources": [
      {
        "name": "SPPU TE DBMS In-Sem Aug 2025 ([6579]-325) — Aug 2025 insem, Q4 a)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/insem_aug_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u2-t8",
    "marks": 5,
    "year": 2025
  },
  {
    "id": "sppu-dbms-is-aug2025-q4b",
    "subjectId": "dbms",
    "unitId": "dbms-u2",
    "label": "VERIFIED PYQ",
    "question": "Write a PL/SQL block of code which accepts the rollno from user. The attendance of rollno entered by user will be checked in student_attendance (RollNo, Attendance) table and display on the screen.",
    "session": "Aug 2025 In-sem",
    "questionNo": "Q4 b)",
    "sources": [
      {
        "name": "SPPU TE DBMS In-Sem Aug 2025 ([6579]-325) — Aug 2025 insem, Q4 b)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/insem_aug_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27).",
    "topicId": "dbms-u2-t7",
    "marks": 5,
    "year": 2025
  },
  {
    "id": "sppu-dbms-is-aug2025-q4c",
    "subjectId": "dbms",
    "unitId": "dbms-u2",
    "label": "VERIFIED PYQ",
    "question": "What is sequence? How to create and use sequence in SQL?",
    "session": "Aug 2025 In-sem",
    "questionNo": "Q4 c)",
    "sources": [
      {
        "name": "SPPU TE DBMS In-Sem Aug 2025 ([6579]-325) — Aug 2025 insem, Q4 c)",
        "url": "https://sppu-pyqs.albatrossc.workers.dev/papers/computer-engineering/te/2019_pattern/database_management_systems_ce/insem_aug_2025_ce_dmsc_2019p.pdf",
        "paperCourse": "310241 Database Management Systems (2019 pattern, TE Computer)"
      }
    ],
    "note": "From the SPPU 2019-pattern TE Computer paper for 310241 Database Management Systems, the predecessor of PCC-251-CSC. No PCC-251-CSC paper exists yet (course effective 2026-27). Not mapped to a specific topic.",
    "marks": 5,
    "year": 2025
  }
];
