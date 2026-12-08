import type { Lesson } from "./types";

/**
 * DBMS (PCC-251-CSC) lessons, keyed by topic id from syllabus.ts.
 * Generated from the StudyHub DBMS study pack plus additions; edit freely.
 */
export const dbmsLessons: Record<string, Lesson> = {
  "dbms-u1-t1": {
    "notesMarkdown": "# DBMS — Purpose, Applications, File System vs DBMS\n\n## What is a DBMS, in plain terms?\n**Data** = raw facts (a roll number, a name, marks). A **database** = an organised collection of related data. A **Database Management System (DBMS)** = the software that lets you create, store, retrieve, update and protect that data — e.g. MySQL, Oracle, PostgreSQL, SQLite.\n\n**Why it matters:** before DBMSs, every program kept its own files. The same student's address lived in the library file, the fees file and the exam file — and they disagreed. A DBMS keeps **one shared, controlled copy**.\n\n## Purpose / advantages of a DBMS\n1. **Controls redundancy** — one fact stored once.\n2. **Consistency** — no conflicting copies.\n3. **Data sharing** — many users and applications use the same data.\n4. **Security** — users get only the access they are granted.\n5. **Integrity** — rules (constraints) stop invalid data.\n6. **Concurrent access** — many users at once, safely (transactions).\n7. **Backup and recovery** — data survives crashes.\n8. **Query language** — SQL answers new questions without writing new programs.\n9. **Data independence** — storage can change without rewriting applications.\n\n## File system vs DBMS\n| Point | File processing system | DBMS |\n|---|---|---|\n| Storage | Separate files per application | One integrated database |\n| Redundancy | High, uncontrolled | Controlled |\n| Consistency | Copies can disagree | Maintained |\n| Access | Write a new program for each query | Ad-hoc queries with SQL |\n| Concurrency | Not handled; lost updates | Transactions and locking |\n| Security | File-level only | User / table / column level |\n| Recovery | Manual | Built in |\n| Data independence | None | Physical and logical |\n\n## Applications\nBanking (accounts, transactions), railway/airline reservation, universities (students, results), e-commerce (products, orders), hospitals, telecom (call records), social media.\n\n## Disadvantages (for balance in an 8-mark answer)\nCost of software/hardware, complexity, need for trained staff, overhead for very small applications.\n\n## Exam angle (6 marks)\n\"Explain the advantages of DBMS over a file processing system\" — write 5–6 numbered drawbacks of file systems (redundancy, inconsistency, difficulty in accessing data, isolation, integrity problems, atomicity problems, concurrent-access anomalies, security) and show how a DBMS solves each. A comparison table earns quick marks.\n\n## Common confusions\n- A **database** is the data; a **DBMS** is the software. \"MySQL is a database\" is loose wording — it is a DBMS.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Which problem of file systems is solved when the same fact is stored only once?",
        "options": [
          "Security",
          "Redundancy",
          "Recovery",
          "Concurrency"
        ],
        "correctIndex": 1,
        "explanation": "Storing a fact once controls redundancy, which also prevents inconsistency."
      },
      {
        "id": "q2",
        "type": "truefalse",
        "prompt": "A DBMS lets you answer a new question using a query instead of writing a new program.",
        "correctIndex": 0,
        "explanation": "SQL supports ad-hoc queries; file systems need a new program for each new requirement."
      },
      {
        "id": "q3",
        "prompt": "Which of these is DBMS software?",
        "options": [
          "Excel file",
          "PostgreSQL",
          "CSV",
          "JSON"
        ],
        "correctIndex": 1,
        "explanation": "PostgreSQL is a DBMS; the others are file formats or tools."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Define DBMS. Explain the advantages of a DBMS over a file processing system.",
        "marks": "6"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "List any four applications of DBMS and explain the role of the database in each.",
        "marks": "4"
      }
    ]
  },
  "dbms-u1-t2": {
    "notesMarkdown": "# Views of Data, Data Abstraction, Data Independence and Database Languages\n\n## Data abstraction — three levels\nA DBMS hides storage complexity by presenting data at three levels (the **three-schema architecture**):\n\n```\n   View 1     View 2     View 3        <- External level (what each user sees)\n       \\         |         /\n        Conceptual schema              <- Conceptual / logical level (whole DB: tables, relationships, constraints)\n               |\n         Internal schema               <- Internal / physical level (files, blocks, indexes, storage)\n```\n\n| Level | Describes | Who uses it |\n|---|---|---|\n| External (view) | Part of the database relevant to one user/app | End users, application programs |\n| Conceptual (logical) | What data is stored and how it is related | DBA, designers |\n| Internal (physical) | How data is actually stored on disk | DBMS, system programmers |\n\n**Schema vs instance:** the *schema* is the design (table structure) — changes rarely. The *instance* is the data at one moment — changes constantly.\n\n## Data independence\nAbility to change the schema at one level **without changing the level above**.\n- **Physical data independence:** change internal level (add an index, move files) without changing the conceptual schema. Easy to achieve.\n- **Logical data independence:** change conceptual schema (add a column/table) without changing external views and applications. Harder to achieve.\n\n## Database languages\n| Group | Purpose | Commands |\n|---|---|---|\n| DDL – Data Definition | Define/alter structure | CREATE, ALTER, DROP, TRUNCATE, RENAME |\n| DML – Data Manipulation | Change data | INSERT, UPDATE, DELETE |\n| DQL – Data Query | Read data | SELECT |\n| DCL – Data Control | Permissions | GRANT, REVOKE |\n| TCL – Transaction Control | Transactions | COMMIT, ROLLBACK, SAVEPOINT |\n\nDML can be **procedural** (say *what* and *how*) or **non-procedural/declarative** (say only *what* — SQL).\n\n## Exam angle (6 marks)\n\"Explain the three levels of data abstraction with a neat diagram\" — draw the three-level diagram above, describe each level in 2 lines, then define physical and logical data independence with one example each.\n\n## Common confusions\n- Physical independence protects the **conceptual** level; logical independence protects the **external** level.\n- TRUNCATE is **DDL**, not DML (it resets the table rather than deleting row by row).\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Adding an index without changing table definitions is an example of:",
        "options": [
          "Logical data independence",
          "Physical data independence",
          "Data redundancy",
          "Normalization"
        ],
        "correctIndex": 1,
        "explanation": "An index is an internal-level change; the conceptual schema is unaffected."
      },
      {
        "id": "q2",
        "prompt": "GRANT and REVOKE belong to:",
        "options": [
          "DDL",
          "DML",
          "DCL",
          "TCL"
        ],
        "correctIndex": 2,
        "explanation": "Data Control Language manages permissions."
      },
      {
        "id": "q3",
        "type": "fill",
        "prompt": "The level of abstraction that describes how data is physically stored is the ____ level.",
        "answers": [
          "internal",
          "physical"
        ],
        "explanation": "Internal (physical) level = files, blocks, indexes."
      },
      {
        "id": "q4",
        "type": "truefalse",
        "prompt": "Logical data independence is generally harder to achieve than physical data independence.",
        "correctIndex": 0,
        "explanation": "Applications depend directly on the logical structure, so changes there ripple outward more easily."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain the three levels of data abstraction with a neat diagram.",
        "marks": "6"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain the different types of database languages with examples.",
        "marks": "6"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "Differentiate between physical and logical data independence.",
        "marks": "4"
      }
    ]
  },
  "dbms-u1-t3": {
    "notesMarkdown": "# Database System Structure\n\n## The big picture\nA DBMS is made of two main engines — the **query processor** and the **storage manager** — sitting between users and the files on disk.\n\n```\n Naive users   App programmers   Sophisticated users   DBA\n     |               |                   |               |\n  App interface   App programs       Query tools    Admin tools\n     \\_______________|___________________|_______________/\n                             |\n                    ┌── QUERY PROCESSOR ──┐\n                    │ DDL interpreter     │\n                    │ DML compiler +      │\n                    │   query optimizer   │\n                    │ Query evaluation    │\n                    │   engine            │\n                    └─────────┬───────────┘\n                    ┌── STORAGE MANAGER ──┐\n                    │ Authorization &     │\n                    │   integrity manager │\n                    │ Transaction manager │\n                    │ File manager        │\n                    │ Buffer manager      │\n                    └─────────┬───────────┘\n                              |\n     Disk: data files · data dictionary · indexes · statistical data\n```\n\n## Components\n**Query processor**\n- **DDL interpreter** — processes DDL and records definitions in the data dictionary.\n- **DML compiler** — translates DML into an evaluation plan; the **query optimizer** picks the cheapest plan.\n- **Query evaluation engine** — executes the plan.\n\n**Storage manager**\n- **Authorization & integrity manager** — checks permissions and constraints.\n- **Transaction manager** — ensures ACID: consistency after failures and correct concurrent execution.\n- **File manager** — allocates disk space, manages file structures.\n- **Buffer manager** — moves data between disk and main memory.\n\n**On disk:** data files, **data dictionary** (metadata — data about data: tables, columns, constraints, users), indexes, statistics.\n\n## Database users\nNaive users (use forms/apps), application programmers, sophisticated users (write queries), specialised users, and the **DBA** (schema definition, storage, access control, backup, tuning).\n\n## Exam angle (6 marks)\n\"Describe the structure of a database system with a neat diagram\" — the diagram carries half the marks. Label both engines and their sub-components, then 1–2 lines per component.\n\n## Common confusions\n- The **data dictionary** stores metadata, not user data.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Which component chooses the most efficient way to execute a query?",
        "options": [
          "Buffer manager",
          "Query optimizer",
          "File manager",
          "DDL interpreter"
        ],
        "correctIndex": 1,
        "explanation": "The optimizer evaluates alternative plans and picks the cheapest."
      },
      {
        "id": "q2",
        "prompt": "The data dictionary stores:",
        "options": [
          "User passwords only",
          "Metadata about the database",
          "Backup copies",
          "Query results"
        ],
        "correctIndex": 1,
        "explanation": "Metadata = definitions of tables, columns, constraints, users."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "The buffer manager moves data between disk and main memory.",
        "correctIndex": 0,
        "explanation": "It decides what to cache in memory."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Describe the structure of a database system with a neat diagram.",
        "marks": "6"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "Explain the role of the DBA.",
        "marks": "4"
      }
    ]
  },
  "dbms-u1-t4": {
    "notesMarkdown": "# Data Models\n\n## What is a data model?\nA **data model** is a set of concepts used to describe the structure of a database — the data, the relationships between data, and the constraints on it.\n\n## Types of data models\n| Model | Structure | Example / use |\n|---|---|---|\n| **Relational** | Tables (relations) of rows and columns; relationships via keys | MySQL, Oracle, PostgreSQL |\n| **Hierarchical** | Tree: each child has exactly one parent (1:N) | IBM IMS, file systems, XML |\n| **Network** | Graph: a record can have many parents (M:N via links) | IDMS (CODASYL) |\n| **Entity-Relationship** | Entities, attributes, relationships (design-level) | Database design |\n| **Object-oriented** | Objects with attributes and methods, inheritance | db4o, ObjectDB |\n| **Document (NoSQL)** | Flexible JSON-like documents | MongoDB |\n\n```\nHierarchical:            Network:               Relational:\n    Dept                 Dept     Project        DEPT(DeptID, Name)\n   /    \\                 |  \\   /  |            EMP(EmpID, Name, DeptID)\n Emp1   Emp2             Emp1  Emp2               (link = matching DeptID)\n```\n\n## Comparison\n- **Hierarchical:** fast for parent→child access; poor for M:N; changing structure is hard.\n- **Network:** supports M:N; navigation through pointers is complex.\n- **Relational:** simple tables, declarative SQL, strong theory (normalization) — the dominant model.\n\n## Exam angle (6 marks)\n\"Explain the relational, hierarchical and network data models\" — one small diagram each + 2 advantages and 1 disadvantage each.\n\n## Common confusions\n- The **ER model** is a *conceptual design* model; the **relational model** is the *implementation* model the design is converted into.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "In the hierarchical model, each child record has:",
        "options": [
          "Many parents",
          "Exactly one parent",
          "No parent",
          "Two parents"
        ],
        "correctIndex": 1,
        "explanation": "Hierarchical = tree, so one parent per child."
      },
      {
        "id": "q2",
        "prompt": "Which model represents data as tables?",
        "options": [
          "Network",
          "Hierarchical",
          "Relational",
          "Document"
        ],
        "correctIndex": 2,
        "explanation": "The relational model stores relations (tables)."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "The network model can represent many-to-many relationships directly.",
        "correctIndex": 0,
        "explanation": "Records can be linked to multiple owners."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain the relational, hierarchical and network data models.",
        "marks": "6"
      }
    ]
  },
  "dbms-u1-t5": {
    "notesMarkdown": "# ER Model — Entities, Attributes, Relationships, Keys and Constraints\n\n## Core terms\n| Term | Meaning | Example |\n|---|---|---|\n| Entity | Real-world object distinguishable from others | A student |\n| Entity set | Collection of similar entities | All students |\n| Attribute | Property of an entity | Name, RollNo |\n| Relationship | Association among entities | Student *enrolls in* Course |\n| Key attribute | Uniquely identifies an entity | RollNo |\n\n## Types of attributes\n- **Simple** (atomic: RollNo) vs **composite** (Name → First, Last).\n- **Single-valued** (DOB) vs **multivalued** (PhoneNumbers) — double ellipse.\n- **Stored** (DOB) vs **derived** (Age, computed from DOB) — dashed ellipse.\n- **Key attribute** — underlined.\n\n## ER symbols (Chen notation)\n| Symbol | Meaning |\n|---|---|\n| Rectangle | Entity set |\n| Double rectangle | Weak entity set |\n| Ellipse | Attribute |\n| Underlined name | Key attribute |\n| Double ellipse | Multivalued attribute |\n| Dashed ellipse | Derived attribute |\n| Diamond | Relationship set |\n| Double diamond | Identifying relationship (for weak entity) |\n| Double line | Total participation |\n\n## Mapping cardinality\n- **1:1** — one person has one passport.\n- **1:N** — one department has many employees.\n- **M:N** — many students take many courses.\n\n## Participation constraints\n- **Total** (double line): every entity must participate — every loan must belong to a customer.\n- **Partial** (single line): participation optional — not every customer has a loan.\n\n## Weak entity\nHas no key of its own; identified by its **owner** entity plus a **partial key (discriminator)**. Example: DEPENDENT of EMPLOYEE, identified by (EmpID, DependentName).\n\n## Keys\n- **Super key:** any set of attributes that uniquely identifies a tuple.\n- **Candidate key:** minimal super key.\n- **Primary key:** candidate key chosen by the designer.\n- **Alternate key:** candidate keys not chosen.\n- **Foreign key:** attribute referring to the primary key of another (or the same) relation.\n- **Composite key:** key made of 2+ attributes.\n\n## Example ER diagram — student enrolment\n```\n (RollNo)  (Name)                          (CourseID)  (Title)\n     \\      /                                   \\      /\n     [ STUDENT ] ==M==< ENROLLS >==N==-- [ COURSE ]\n                          |\n                       (Grade)\n```\nSTUDENT–COURSE is M:N; *Grade* is an attribute of the relationship (it belongs to the pair, not to either entity alone).\n\n## Exam angle (6–8 marks)\n\"Draw an ER diagram for a library / college / hospital management system\" — identify 3–4 entities, key attributes (underlined), at least one multivalued/derived attribute, relationships with cardinality, and one weak entity if natural. State assumptions in 2–3 lines.\n\n## Common confusions\n- Candidate key is **minimal**; a super key may contain extra attributes.\n- An attribute on an M:N relationship (Grade) cannot be moved to either entity.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "A double ellipse in an ER diagram represents a:",
        "options": [
          "Derived attribute",
          "Multivalued attribute",
          "Key attribute",
          "Weak entity"
        ],
        "correctIndex": 1,
        "explanation": "Double ellipse = multivalued (e.g. phone numbers)."
      },
      {
        "id": "q2",
        "prompt": "A minimal super key is called a:",
        "options": [
          "Foreign key",
          "Candidate key",
          "Composite key",
          "Alternate key"
        ],
        "correctIndex": 1,
        "explanation": "Candidate key = super key with no redundant attribute."
      },
      {
        "id": "q3",
        "type": "fill",
        "prompt": "An entity that cannot be identified by its own attributes alone is a ____ entity.",
        "answers": [
          "weak"
        ],
        "explanation": "Weak entities depend on an owner entity plus a partial key."
      },
      {
        "id": "q4",
        "type": "truefalse",
        "prompt": "Age, calculated from Date of Birth, is a derived attribute.",
        "correctIndex": 0,
        "explanation": "Derived attributes are computed from stored ones (dashed ellipse)."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Define entity, attribute, relationship, key and cardinality with examples.",
        "marks": "6"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Draw an ER diagram for a college or library management system.",
        "marks": "8"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain primary key, candidate key, super key, alternate key and foreign key.",
        "marks": "6"
      }
    ]
  },
  "dbms-u1-t6": {
    "notesMarkdown": "# Extended ER (EER) Features\n\n## Why EER?\nBasic ER cannot express \"a STUDENT *is a* PERSON\". EER adds **subclasses, superclasses and inheritance**.\n\n## Specialization (top-down)\nSplit a higher-level entity into lower-level sub-entities based on distinguishing characteristics.\n```\n               [ PERSON ]  (ID, Name, Address)\n                    |\n                  ( ISA )\n                 /       \\\n         [ STUDENT ]   [ TEACHER ]\n         (RollNo, CGPA) (EmpID, Salary)\n```\n\n## Generalization (bottom-up)\nCombine entities with common features into a higher-level entity: CAR and TRUCK → VEHICLE. Same diagram, opposite design direction.\n\n## Inheritance\nLower-level entities **inherit all attributes and relationships** of the higher-level entity — a STUDENT automatically has ID, Name, Address.\n\n## Constraints on specialization\n- **Disjoint vs overlapping:** can an entity belong to only one subclass (disjoint, *d*) or several (overlapping, *o*)? A person could be both student and teacher → overlapping.\n- **Total vs partial:** must every superclass entity belong to some subclass? (double line = total)\n\n## Aggregation\nTreat a **relationship set as an entity** so it can participate in another relationship.\n```\n   +------------------------------------------+\n   | [EMPLOYEE] --< WORKS_ON >-- [PROJECT]     |   <- aggregated as one unit\n   +--------------------|----------------------+\n                   < MONITORED_BY >\n                        |\n                   [ MANAGER ]\n```\nA manager monitors a particular *employee-on-project* assignment, not the employee or project alone.\n\n## Exam angle (6 marks)\n\"Explain specialization, generalization and aggregation with examples\" — one diagram each, and state top-down vs bottom-up clearly.\n\n## Common confusions\n- Specialization and generalization produce the **same diagram**; they differ only in design direction.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Generalization is a ____ design process.",
        "options": [
          "Top-down",
          "Bottom-up",
          "Random",
          "Recursive"
        ],
        "correctIndex": 1,
        "explanation": "Generalization combines lower-level entities upward."
      },
      {
        "id": "q2",
        "prompt": "Treating a relationship as a higher-level entity is called:",
        "options": [
          "Specialization",
          "Aggregation",
          "Inheritance",
          "Normalization"
        ],
        "correctIndex": 1,
        "explanation": "Aggregation lets a relationship participate in another relationship."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "In an overlapping specialization, an entity may belong to more than one subclass.",
        "correctIndex": 0,
        "explanation": "Overlapping (o) vs disjoint (d)."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain specialization, generalization and inheritance in EER modelling.",
        "marks": "6"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "Explain aggregation with a suitable EER diagram.",
        "marks": "4"
      }
    ]
  },
  "dbms-u1-t7": {
    "notesMarkdown": "# Converting ER/EER Diagrams into Tables\n\n## Mapping rules\n| ER construct | Relational mapping |\n|---|---|\n| Strong entity | One table; key attribute → primary key |\n| Composite attribute | Store only its simple components as columns |\n| Multivalued attribute | New table (owner key, value); PK = both |\n| Derived attribute | Usually not stored (compute when needed) |\n| Weak entity | Table with owner's PK as FK + partial key; PK = (owner PK, partial key) |\n| 1:1 relationship | FK on either side — prefer the side with total participation |\n| 1:N relationship | PK of the \"1\" side becomes FK on the \"N\" side |\n| M:N relationship | New junction table with both PKs as FKs; PK = both; relationship attributes go here |\n| Specialization | Option A: table per superclass + table per subclass (subclass PK = FK to superclass). Option B: one table per subclass with inherited attributes (only for total, disjoint). |\n\n## Worked example — college case study\nEntities: STUDENT(RollNo, Name{First, Last}, Phones*), COURSE(CourseID, Title), FACULTY(FacID, FName). Relationships: STUDENT M:N COURSE (Enrolls, attribute Grade); FACULTY 1:N COURSE (Teaches).\n\n```\nSTUDENT(RollNo PK, FirstName, LastName)\nSTUDENT_PHONE(RollNo FK, Phone)            PK (RollNo, Phone)\nFACULTY(FacID PK, FName)\nCOURSE(CourseID PK, Title, FacID FK)       <- 1:N: FK on the N side\nENROLLS(RollNo FK, CourseID FK, Grade)     PK (RollNo, CourseID)   <- M:N\n```\n\n## Exam angle (6 marks)\nState each rule, then apply it to the given diagram — examiners want the final table list with **PK underlined and FKs marked**.\n\n## Common confusions\n- Never put the FK on the \"1\" side of a 1:N — that would need a multivalued column.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "An M:N relationship is mapped to:",
        "options": [
          "A foreign key on one side",
          "A separate table with both keys",
          "A multivalued column",
          "Nothing"
        ],
        "correctIndex": 1,
        "explanation": "Junction table; its PK is the combination of both keys."
      },
      {
        "id": "q2",
        "prompt": "For a 1:N relationship DEPT–EMP, the foreign key goes in:",
        "options": [
          "DEPT",
          "EMP",
          "Both",
          "A new table"
        ],
        "correctIndex": 1,
        "explanation": "Put the PK of the '1' side (DEPT) into the 'N' side (EMP)."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "A multivalued attribute needs its own table.",
        "correctIndex": 0,
        "explanation": "Table (owner key, value) keeps every cell atomic."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain the steps for converting an ER diagram into relational tables.",
        "marks": "6"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "Convert the college ER diagram (STUDENT, COURSE, FACULTY) into tables and mark primary and foreign keys.",
        "marks": "6"
      }
    ]
  },
  "dbms-u2-t1": {
    "notesMarkdown": "# SQL Basics — DDL, DML, SELECT and Operators\n\n## Sample schema used in Unit II\n```\nSTUDENT(RollNo, Name, City, Age, DeptID)\nDEPARTMENT(DeptID, DeptName)\nCOURSE(CourseID, CourseName, Credits)\nENROLLMENT(RollNo, CourseID, Marks)      -- PK (RollNo, CourseID)\n```\n\n## DDL — defining structure\n```sql\nCREATE TABLE Department (\n  DeptID   INT PRIMARY KEY,\n  DeptName VARCHAR(30) UNIQUE NOT NULL\n);\nCREATE TABLE Student (\n  RollNo INT PRIMARY KEY,\n  Name   VARCHAR(50) NOT NULL,\n  City   VARCHAR(30) DEFAULT 'Pune',\n  Age    INT CHECK (Age >= 16),\n  DeptID INT REFERENCES Department(DeptID)\n);\nALTER TABLE Student ADD Email VARCHAR(80);\nALTER TABLE Student DROP COLUMN Email;\nTRUNCATE TABLE Student;   -- removes all rows, keeps structure\nDROP TABLE Student;       -- removes the table itself\n```\nConstraints: PRIMARY KEY, FOREIGN KEY/REFERENCES, UNIQUE, NOT NULL, CHECK, DEFAULT.\n\n## DML — changing data\n```sql\nINSERT INTO Student (RollNo, Name, City, Age, DeptID) VALUES (1, 'Asha', 'Pune', 20, 10);\nUPDATE Student SET City = 'Mumbai' WHERE RollNo = 1;\nDELETE FROM Student WHERE RollNo = 1;\n```\n\n## SELECT\n```sql\nSELECT * FROM Student;\nSELECT Name, City FROM Student WHERE Age >= 18;\nSELECT DISTINCT City FROM Student;\nSELECT * FROM Student ORDER BY Name ASC, Age DESC;\nSELECT Name AS StudentName FROM Student;      -- alias\n```\nLogical order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.\n\n## Operators\n| Kind | Operators |\n|---|---|\n| Comparison | = <> > < >= <= |\n| Logical | AND OR NOT |\n| Range | BETWEEN 18 AND 22 (inclusive) |\n| List | IN ('Pune', 'Nashik') |\n| Pattern | LIKE 'A%' (starts with A), LIKE '_s%' (2nd letter s) |\n| Null | IS NULL / IS NOT NULL (never = NULL) |\n\n## DELETE vs TRUNCATE vs DROP\n| | DELETE | TRUNCATE | DROP |\n|---|---|---|---|\n| Type | DML | DDL | DDL |\n| Removes | Selected rows (WHERE) | All rows | Table + structure |\n| Rollback | Yes (before commit) | Usually no | No |\n\n## Exam angle (6 marks)\n\"Write SQL to create a table with primary key, foreign key and check constraints, and insert/update/delete rows\" — write clean SQL with constraint names where possible.\n\n## Common confusions\n- `WHERE City = NULL` never matches — use `IS NULL`.\n- `%` = any number of characters, `_` = exactly one character.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Which command removes all rows but keeps the table structure?",
        "options": [
          "DELETE without WHERE",
          "TRUNCATE",
          "DROP",
          "Both DELETE and TRUNCATE, but only TRUNCATE is DDL"
        ],
        "correctIndex": 3,
        "explanation": "Both empty the table; TRUNCATE is DDL and faster, DELETE is DML and can be rolled back."
      },
      {
        "id": "q2",
        "type": "fill",
        "prompt": "To find students whose name starts with 'A', use WHERE Name LIKE '____'.",
        "answers": [
          "A%"
        ],
        "explanation": "% matches any sequence of characters."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "BETWEEN 18 AND 22 includes both 18 and 22.",
        "correctIndex": 0,
        "explanation": "BETWEEN is inclusive."
      },
      {
        "id": "q4",
        "prompt": "Which correctly finds students with no city?",
        "options": [
          "City = NULL",
          "City IS NULL",
          "City == NULL",
          "City EMPTY"
        ],
        "correctIndex": 1,
        "explanation": "NULL comparisons need IS NULL."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Differentiate DDL, DML, DCL and TCL with suitable commands.",
        "marks": "6"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Write SQL statements to create a table with primary key, foreign key and check constraints.",
        "marks": "6"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "Differentiate DELETE, TRUNCATE and DROP.",
        "marks": "4"
      }
    ]
  },
  "dbms-u2-t2": {
    "notesMarkdown": "# SQL Functions, Aggregate Functions, GROUP BY and HAVING\n\n## Single-row functions\n| Type | Examples |\n|---|---|\n| String | UPPER('pune') → PUNE, LOWER, LENGTH('DBMS') → 4, SUBSTR('Database', 1, 4) → Data, CONCAT, TRIM |\n| Numeric | ROUND(15.678, 1) → 15.7, CEIL(4.2) → 5, FLOOR(4.8) → 4, ABS(-7) → 7, MOD(10, 3) → 1, POWER, SQRT |\n| Date | CURRENT_DATE / SYSDATE, EXTRACT(YEAR FROM d), ADD_MONTHS, MONTHS_BETWEEN (Oracle), date arithmetic |\n| Conversion | TO_CHAR, TO_DATE, CAST |\n\n## Aggregate functions (one result per group)\nCOUNT(*), COUNT(col), SUM, AVG, MIN, MAX. All except COUNT(*) **ignore NULLs**.\n```sql\nSELECT COUNT(*), AVG(Age), MAX(Age) FROM Student;\n```\n\n## GROUP BY and HAVING\n```sql\n-- students per department\nSELECT DeptID, COUNT(*) AS Total\nFROM Student\nGROUP BY DeptID;\n\n-- departments whose average age is above 19, ignoring students under 17\nSELECT DeptID, AVG(Age) AS AvgAge\nFROM Student\nWHERE Age >= 17            -- filters ROWS before grouping\nGROUP BY DeptID\nHAVING AVG(Age) > 19       -- filters GROUPS after aggregation\nORDER BY AvgAge DESC;\n```\nRule: every non-aggregated column in SELECT must appear in GROUP BY.\n\n## WHERE vs HAVING\n| WHERE | HAVING |\n|---|---|\n| Filters rows | Filters groups |\n| Before GROUP BY | After GROUP BY |\n| Cannot use aggregates | Uses aggregates |\n\n## Exam angle (4–6 marks)\n\"Explain GROUP BY and HAVING with an example\" — show a small table, the query, and the resulting grouped output.\n\n## Common confusions\n- `COUNT(col)` skips NULLs; `COUNT(*)` counts all rows.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Which clause filters groups after aggregation?",
        "options": [
          "WHERE",
          "HAVING",
          "ORDER BY",
          "DISTINCT"
        ],
        "correctIndex": 1,
        "explanation": "HAVING works on grouped results."
      },
      {
        "id": "q2",
        "type": "truefalse",
        "prompt": "AVG() includes NULL values as zero.",
        "correctIndex": 1,
        "explanation": "Aggregates other than COUNT(*) ignore NULLs."
      },
      {
        "id": "q3",
        "type": "fill",
        "prompt": "ROUND(15.678, 1) returns ____.",
        "answers": [
          "15.7"
        ],
        "explanation": "Rounds to one decimal place."
      },
      {
        "id": "q4",
        "prompt": "SELECT DeptID, Name, COUNT(*) FROM Student GROUP BY DeptID is invalid because:",
        "options": [
          "COUNT needs a column",
          "Name is not in GROUP BY",
          "DeptID must be aggregated",
          "GROUP BY needs HAVING"
        ],
        "correctIndex": 1,
        "explanation": "Non-aggregated columns must appear in GROUP BY."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain aggregate functions with examples.",
        "marks": "4"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain GROUP BY and HAVING clauses with an example.",
        "marks": "6"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "Write SQL to display the number of students in each city having more than 5 students.",
        "marks": "4"
      }
    ]
  },
  "dbms-u2-t3": {
    "notesMarkdown": "# Joins and Set Operations\n\n## Joins — combine rows of two tables\n| Join | Returns |\n|---|---|\n| INNER JOIN | Only matching rows from both tables |\n| LEFT (OUTER) JOIN | All left rows + matching right; NULL where no match |\n| RIGHT (OUTER) JOIN | All right rows + matching left |\n| FULL OUTER JOIN | All rows of both; NULLs where no match |\n| CROSS JOIN | Cartesian product (every pair) — m × n rows |\n| SELF JOIN | Table joined with itself (e.g. employee–manager) |\n| NATURAL JOIN | Inner join on all columns with the same name |\n\n```sql\nSELECT s.Name, d.DeptName\nFROM Student s INNER JOIN Department d ON s.DeptID = d.DeptID;\n\n-- students with or without a department\nSELECT s.Name, d.DeptName\nFROM Student s LEFT JOIN Department d ON s.DeptID = d.DeptID;\n\n-- self join: each employee with their manager\nSELECT e.Name, m.Name AS Manager\nFROM Emp e JOIN Emp m ON e.MgrID = m.EmpID;\n```\n\n## Quick picture\n```\n Student.DeptID: 10, 20, NULL      Department.DeptID: 10, 20, 30\n INNER  -> rows for 10, 20\n LEFT   -> 10, 20, NULL-student (DeptName NULL)\n RIGHT  -> 10, 20, 30 (student columns NULL)\n FULL   -> 10, 20, NULL-student, 30\n```\n\n## Set operations\nBoth queries must return the **same number of columns with compatible types**.\n| Operator | Result |\n|---|---|\n| UNION | Rows in either, duplicates removed |\n| UNION ALL | Rows in either, duplicates kept |\n| INTERSECT | Rows in both |\n| MINUS (Oracle) / EXCEPT | Rows in first but not second |\n\n```sql\nSELECT RollNo FROM Enrollment WHERE CourseID = 'DBMS'\nINTERSECT\nSELECT RollNo FROM Enrollment WHERE CourseID = 'ADS';   -- students taking both\n```\n\n## Exam angle (6 marks)\n\"Explain different types of joins with examples\" — two tiny tables + the result of each join earns full marks quickly.\n\n## Common confusions\n- A join combines **columns** side by side; UNION stacks **rows**.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Which join returns all rows of the left table even without a match?",
        "options": [
          "INNER",
          "LEFT OUTER",
          "CROSS",
          "NATURAL"
        ],
        "correctIndex": 1,
        "explanation": "Unmatched right-side columns become NULL."
      },
      {
        "id": "q2",
        "prompt": "Which set operator keeps duplicate rows?",
        "options": [
          "UNION",
          "UNION ALL",
          "INTERSECT",
          "MINUS"
        ],
        "correctIndex": 1,
        "explanation": "UNION removes duplicates; UNION ALL keeps them."
      },
      {
        "id": "q3",
        "type": "fill",
        "prompt": "A CROSS JOIN of a 4-row table and a 5-row table gives ____ rows.",
        "answers": [
          "20",
          "twenty"
        ],
        "explanation": "Cartesian product: 4 × 5."
      },
      {
        "id": "q4",
        "type": "truefalse",
        "prompt": "INTERSECT returns rows present in both query results.",
        "correctIndex": 0,
        "explanation": "Common rows only."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain different types of joins with examples.",
        "marks": "6"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain UNION, UNION ALL, INTERSECT and MINUS/EXCEPT.",
        "marks": "4"
      }
    ]
  },
  "dbms-u2-t4": {
    "notesMarkdown": "# Nested Queries (Subqueries)\n\n## What is a subquery?\nA query inside another query — in WHERE, FROM or SELECT. The inner query runs first (unless correlated).\n\n```sql\n-- students older than the average\nSELECT Name FROM Student\nWHERE Age > (SELECT AVG(Age) FROM Student);\n\n-- students of the Computer department\nSELECT Name FROM Student\nWHERE DeptID IN (SELECT DeptID FROM Department WHERE DeptName = 'Computer');\n```\n\n## Types\n| Type | Returns | Used with |\n|---|---|---|\n| Single-row | One value | = < > <= >= <> |\n| Multi-row | Many values | IN, NOT IN, ANY, ALL |\n| Correlated | Re-evaluated for each outer row | EXISTS, NOT EXISTS, comparisons |\n\n## ANY, ALL, EXISTS\n```sql\n-- older than ALL students of dept 20\nSELECT Name FROM Student WHERE Age > ALL (SELECT Age FROM Student WHERE DeptID = 20);\n\n-- correlated: departments that have at least one student\nSELECT DeptName FROM Department d\nWHERE EXISTS (SELECT 1 FROM Student s WHERE s.DeptID = d.DeptID);\n\n-- second-highest marks\nSELECT MAX(Marks) FROM Enrollment\nWHERE Marks < (SELECT MAX(Marks) FROM Enrollment);\n```\n- `> ANY` = greater than at least one (greater than the minimum).\n- `> ALL` = greater than every value (greater than the maximum).\n\n## Exam angle (4–6 marks)\n\"Write a nested query to find records above the average\" or \"second highest salary\" — both classics.\n\n## Common confusions\n- Using `=` with a subquery that returns several rows causes an error — use `IN`.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "A subquery returning several values should be compared using:",
        "options": [
          "=",
          "IN",
          "LIKE",
          "BETWEEN"
        ],
        "correctIndex": 1,
        "explanation": "IN (or ANY/ALL) handles multiple values."
      },
      {
        "id": "q2",
        "prompt": "A subquery that refers to a column of the outer query is:",
        "options": [
          "Scalar",
          "Correlated",
          "Independent",
          "Recursive"
        ],
        "correctIndex": 1,
        "explanation": "It is re-evaluated for every outer row."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "x > ALL (subquery) means x is greater than the maximum value returned.",
        "correctIndex": 0,
        "explanation": "It must beat every value."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Write a nested SQL query to find records above the average value.",
        "marks": "4"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "Write SQL to find the second-highest marks in ENROLLMENT.",
        "marks": "4"
      }
    ]
  },
  "dbms-u2-t5": {
    "notesMarkdown": "# Views and Indexes\n\n## View\nA **view** is a **virtual table** defined by a stored query. It stores no data of its own (except materialized views).\n```sql\nCREATE VIEW PuneStudents AS\nSELECT RollNo, Name FROM Student WHERE City = 'Pune';\n\nSELECT * FROM PuneStudents;          -- use like a table\nCREATE OR REPLACE VIEW ...;          -- modify\nDROP VIEW PuneStudents;\n```\n**Advantages:** security (hide columns/rows), simplicity (save complex joins), logical data independence, consistent reports.\n**Updatable view:** generally from one table, no GROUP BY/DISTINCT/aggregates, includes required NOT NULL columns. `WITH CHECK OPTION` blocks updates that would make a row leave the view.\n\n## Index\nAn **index** is a data structure (usually a B+ tree) that speeds up searching on a column — like a book's index.\n```sql\nCREATE INDEX idx_student_name ON Student(Name);\nCREATE UNIQUE INDEX idx_email ON Student(Email);\nDROP INDEX idx_student_name;\n```\n**Pros:** faster WHERE, JOIN and ORDER BY on indexed columns.\n**Cons:** extra storage; INSERT/UPDATE/DELETE get slower (the index must be maintained). Primary keys are indexed automatically in most DBMSs.\n\n## Table vs view\n| Table | View |\n|---|---|\n| Stores data physically | Stores only the query |\n| Always updatable | Updatable only in simple cases |\n| Independent | Depends on base tables |\n\n## Exam angle (4–6 marks)\n\"Explain views and indexes, state advantages\" — CREATE syntax + 3 advantages each + one disadvantage of indexes.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "A view is best described as:",
        "options": [
          "A copy of a table",
          "A virtual table based on a query",
          "An index",
          "A trigger"
        ],
        "correctIndex": 1,
        "explanation": "It stores the query, not the data."
      },
      {
        "id": "q2",
        "type": "truefalse",
        "prompt": "Adding an index can slow down INSERT operations.",
        "correctIndex": 0,
        "explanation": "The index must be updated on every insert."
      },
      {
        "id": "q3",
        "prompt": "Which helps restrict which columns a user can see?",
        "options": [
          "Index",
          "View",
          "Sequence",
          "Cursor"
        ],
        "correctIndex": 1,
        "explanation": "Expose only the allowed columns through a view."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain views and indexes. State their advantages.",
        "marks": "6"
      }
    ]
  },
  "dbms-u2-t6": {
    "notesMarkdown": "# DCL and TCL\n\n## DCL — Data Control Language\n```sql\nGRANT SELECT, INSERT ON Student TO user1;\nGRANT ALL PRIVILEGES ON Student TO user2 WITH GRANT OPTION;  -- user2 may grant further\nREVOKE INSERT ON Student FROM user1;\n```\n- **Privileges:** SELECT, INSERT, UPDATE, DELETE, REFERENCES, ALL.\n- **Roles** group privileges: `CREATE ROLE clerk; GRANT SELECT ON Student TO clerk; GRANT clerk TO user1;`\n\n## TCL — Transaction Control Language\n```sql\nUPDATE Account SET Bal = Bal - 500 WHERE AccNo = 'A';\nSAVEPOINT after_debit;\nUPDATE Account SET Bal = Bal + 500 WHERE AccNo = 'B';\nROLLBACK TO after_debit;   -- undo only the credit\nCOMMIT;                    -- make remaining changes permanent\n```\n| Command | Effect |\n|---|---|\n| COMMIT | Makes all changes of the current transaction permanent |\n| ROLLBACK | Undoes all uncommitted changes |\n| SAVEPOINT name | Marks a point inside a transaction |\n| ROLLBACK TO name | Undoes changes made after that savepoint |\n\nDDL statements usually cause an **implicit commit** (e.g. in Oracle and MySQL).\n\n## Exam angle (4 marks)\n\"Explain COMMIT, ROLLBACK and SAVEPOINT\" — a 5-line example like the one above is the best answer.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Which command makes transaction changes permanent?",
        "options": [
          "SAVEPOINT",
          "ROLLBACK",
          "COMMIT",
          "GRANT"
        ],
        "correctIndex": 2,
        "explanation": "COMMIT ends the transaction and saves changes."
      },
      {
        "id": "q2",
        "prompt": "WITH GRANT OPTION allows the grantee to:",
        "options": [
          "Drop the table",
          "Grant the same privilege to others",
          "Bypass constraints",
          "Commit automatically"
        ],
        "correctIndex": 1,
        "explanation": "It passes on the right to grant."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "ROLLBACK TO a savepoint undoes all changes since the transaction started.",
        "correctIndex": 1,
        "explanation": "Only changes after the savepoint are undone."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain COMMIT, ROLLBACK and SAVEPOINT.",
        "marks": "4"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "Explain GRANT and REVOKE with examples.",
        "marks": "4"
      }
    ]
  },
  "dbms-u2-t7": {
    "notesMarkdown": "# PL/SQL — Block Structure and Control Statements\n\n## What is PL/SQL?\nOracle's **procedural extension of SQL**: SQL + variables, conditions, loops, exception handling. Benefits: send a whole block to the server in one go (less network traffic), modular code (procedures, functions), error handling.\n\n## Block structure\n```sql\nDECLARE                      -- optional: variables, constants, cursors\n  v_count NUMBER := 0;\n  c_pass  CONSTANT NUMBER := 40;\n  v_name  Student.Name%TYPE;           -- same type as the column\nBEGIN                        -- mandatory: executable statements\n  SELECT COUNT(*) INTO v_count FROM Student;\n  DBMS_OUTPUT.PUT_LINE('Students: ' || v_count);\nEXCEPTION                    -- optional: error handlers\n  WHEN NO_DATA_FOUND THEN DBMS_OUTPUT.PUT_LINE('No row');\n  WHEN OTHERS THEN DBMS_OUTPUT.PUT_LINE('Error: ' || SQLERRM);\nEND;\n/\n```\n`%TYPE` copies a column's type; `%ROWTYPE` declares a record matching a whole row. `SET SERVEROUTPUT ON` shows DBMS_OUTPUT.\n\n## Control statements\n```sql\n-- IF\nIF marks >= 75 THEN grade := 'Distinction';\nELSIF marks >= 40 THEN grade := 'Pass';\nELSE grade := 'Fail';\nEND IF;\n\n-- CASE\nCASE grade WHEN 'A' THEN ... WHEN 'B' THEN ... ELSE ... END CASE;\n\n-- Simple LOOP\nLOOP  i := i + 1;  EXIT WHEN i > 5;  END LOOP;\n\n-- WHILE\nWHILE i <= 5 LOOP  ...  i := i + 1;  END LOOP;\n\n-- FOR (counter declared automatically)\nFOR i IN 1..5 LOOP  DBMS_OUTPUT.PUT_LINE(i);  END LOOP;\nFOR i IN REVERSE 1..5 LOOP ... END LOOP;\n```\n\n## Exceptions\nPredefined: NO_DATA_FOUND, TOO_MANY_ROWS, ZERO_DIVIDE, DUP_VAL_ON_INDEX. User-defined: declare `e_low EXCEPTION;`, `RAISE e_low;`, handle in `WHEN e_low THEN`.\n\n## Exam angle (6 marks)\n\"Write a PL/SQL block using IF-ELSE and a loop\" — e.g. print the grade for marks, or print a multiplication table with FOR.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Which section of a PL/SQL block is mandatory?",
        "options": [
          "DECLARE",
          "BEGIN…END",
          "EXCEPTION",
          "All three"
        ],
        "correctIndex": 1,
        "explanation": "Only the executable section is required."
      },
      {
        "id": "q2",
        "prompt": "v_name Student.Name%TYPE means:",
        "options": [
          "v_name is a table",
          "v_name has the same data type as Student.Name",
          "v_name is a cursor",
          "v_name is constant"
        ],
        "correctIndex": 1,
        "explanation": "%TYPE anchors to the column's type."
      },
      {
        "id": "q3",
        "type": "fill",
        "prompt": "The exception raised when SELECT INTO returns no row is ____.",
        "answers": [
          "NO_DATA_FOUND"
        ],
        "explanation": "TOO_MANY_ROWS is raised when it returns more than one."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Write a PL/SQL block using IF-ELSE and a loop.",
        "marks": "6"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "Explain the block structure of PL/SQL with an example.",
        "marks": "4"
      }
    ]
  },
  "dbms-u2-t8": {
    "notesMarkdown": "# PL/SQL — Cursors, Stored Procedures, Functions and Triggers\n\n## Cursor\nA **cursor** is a pointer to the result set of a query, letting PL/SQL process rows one at a time.\n- **Implicit cursor:** created automatically for DML and SELECT INTO. Attributes: `SQL%FOUND`, `SQL%NOTFOUND`, `SQL%ROWCOUNT`.\n- **Explicit cursor:** declared by the programmer for multi-row queries — DECLARE → OPEN → FETCH → CLOSE.\n```sql\nDECLARE\n  CURSOR c_stu IS SELECT Name, Age FROM Student WHERE City = 'Pune';\n  r c_stu%ROWTYPE;\nBEGIN\n  OPEN c_stu;\n  LOOP\n    FETCH c_stu INTO r;\n    EXIT WHEN c_stu%NOTFOUND;\n    DBMS_OUTPUT.PUT_LINE(r.Name || ' ' || r.Age);\n  END LOOP;\n  CLOSE c_stu;\nEND;\n/\n-- shorter: cursor FOR loop opens, fetches and closes automatically\nFOR r IN c_stu LOOP ... END LOOP;\n```\nExplicit cursor attributes: `%ISOPEN, %FOUND, %NOTFOUND, %ROWCOUNT`.\n\n## Stored procedure\n```sql\nCREATE OR REPLACE PROCEDURE raise_marks(p_roll IN NUMBER, p_by IN NUMBER) AS\nBEGIN\n  UPDATE Enrollment SET Marks = Marks + p_by WHERE RollNo = p_roll;\nEND;\n/\nEXEC raise_marks(1, 5);\n```\nParameter modes: **IN** (input), **OUT** (returns a value), **IN OUT** (both).\n\n## Function\n```sql\nCREATE OR REPLACE FUNCTION total_students RETURN NUMBER AS\n  v NUMBER;\nBEGIN\n  SELECT COUNT(*) INTO v FROM Student;\n  RETURN v;\nEND;\n/\nSELECT total_students FROM dual;\n```\n\n## Trigger\nRuns **automatically** when an event (INSERT / UPDATE / DELETE) happens on a table.\n```sql\nCREATE OR REPLACE TRIGGER trg_check_age\nBEFORE INSERT OR UPDATE ON Student\nFOR EACH ROW\nBEGIN\n  IF :NEW.Age < 16 THEN\n    RAISE_APPLICATION_ERROR(-20001, 'Age must be at least 16');\n  END IF;\nEND;\n/\n```\nTypes: BEFORE/AFTER, row-level (FOR EACH ROW, uses :NEW/:OLD) vs statement-level. Uses: auditing, enforcing complex rules, auto-updating derived data.\n\n## Procedure vs function vs trigger\n| | Procedure | Function | Trigger |\n|---|---|---|---|\n| Returns | No (may use OUT params) | Exactly one value via RETURN | No |\n| Called by | EXEC / another block | Expressions, SELECT | Fired automatically by an event |\n| Parameters | IN, OUT, IN OUT | Usually IN | None |\n\n## Exam angle (6–8 marks)\n\"Differentiate stored procedure, function and trigger\" (table above) or \"Explain cursors; differentiate implicit and explicit\" — include the 4 explicit-cursor steps.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Which cursor is created automatically for an UPDATE statement?",
        "options": [
          "Explicit",
          "Implicit",
          "Ref cursor",
          "Parameterized"
        ],
        "correctIndex": 1,
        "explanation": "Oracle manages implicit cursors for DML."
      },
      {
        "id": "q2",
        "prompt": "Which object runs automatically on INSERT into a table?",
        "options": [
          "Procedure",
          "Function",
          "Trigger",
          "View"
        ],
        "correctIndex": 2,
        "explanation": "Triggers fire on events."
      },
      {
        "id": "q3",
        "type": "fill",
        "prompt": "The correct order for an explicit cursor is DECLARE, OPEN, ____, CLOSE.",
        "answers": [
          "FETCH"
        ],
        "explanation": "FETCH reads one row at a time."
      },
      {
        "id": "q4",
        "type": "truefalse",
        "prompt": "A function must return a value.",
        "correctIndex": 0,
        "explanation": "Functions use RETURN; procedures need not return anything."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain cursors in PL/SQL and differentiate implicit and explicit cursors.",
        "marks": "6"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Differentiate stored procedure, function and trigger.",
        "marks": "6"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "Write a row-level trigger that prevents inserting a student younger than 16.",
        "marks": "6"
      }
    ]
  },
  "dbms-u3-t1": {
    "notesMarkdown": "# Relational Model and Codd's Rules\n\n## Terminology\n| Formal term | Informal term |\n|---|---|\n| Relation | Table |\n| Tuple | Row / record |\n| Attribute | Column / field |\n| Domain | Set of allowed values of an attribute |\n| Degree | Number of attributes (columns) |\n| Cardinality | Number of tuples (rows) |\n| Relation schema | Structure: STUDENT(RollNo, Name, Age) |\n| Relation instance | The set of tuples at a given moment |\n\n```\nSTUDENT  (degree 3, cardinality 3)\n+--------+-------+-----+\n| RollNo | Name  | Age |   <- attributes\n+--------+-------+-----+\n|   1    | Asha  | 20  |   <- tuple\n|   2    | Ravi  | 21  |\n|   3    | Mira  | 19  |\n+--------+-------+-----+\n```\n\n## Properties of a relation\n- Each cell holds an **atomic** value.\n- No two tuples are identical.\n- Order of tuples and of attributes does not matter.\n- Each attribute has a distinct name; values come from its domain.\n\n## Codd's 12 rules (+ Rule 0)\nRule 0 — **Foundation:** the system must manage databases entirely through its relational capabilities.\n1. **Information rule** — all data is represented as values in tables.\n2. **Guaranteed access** — every value is reachable by table name + primary key + column name.\n3. **Systematic treatment of NULLs** — NULL means missing/unknown, distinct from 0 or blank.\n4. **Active online catalog** — the data dictionary is itself stored as relations, queryable by users.\n5. **Comprehensive data sublanguage** — one language (e.g. SQL) for definition, manipulation, integrity, authorization, transactions.\n6. **View updating** — all theoretically updatable views are updatable by the system.\n7. **High-level insert, update, delete** — set-at-a-time operations, not just row-at-a-time.\n8. **Physical data independence**.\n9. **Logical data independence**.\n10. **Integrity independence** — integrity constraints are stored in the catalog, not in application programs.\n11. **Distribution independence** — users need not know whether data is distributed.\n12. **Non-subversion** — a low-level interface cannot bypass integrity rules.\n\n## Exam angle (4–6 marks)\n\"Explain the relational model and its basic terminology\" — the table + labelled diagram. For Codd's rules, list all 12 with one line each.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "The number of attributes in a relation is its:",
        "options": [
          "Cardinality",
          "Degree",
          "Domain",
          "Arity of tuples"
        ],
        "correctIndex": 1,
        "explanation": "Degree = columns; cardinality = rows."
      },
      {
        "id": "q2",
        "prompt": "Which Codd rule says NULL must be handled systematically?",
        "options": [
          "Rule 1",
          "Rule 3",
          "Rule 8",
          "Rule 12"
        ],
        "correctIndex": 1,
        "explanation": "Rule 3 — systematic treatment of null values."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "In a relation, the order of rows is significant.",
        "correctIndex": 1,
        "explanation": "A relation is a set; order does not matter."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain the relational model and its basic terminology.",
        "marks": "6"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "State and explain any six of Codd's rules.",
        "marks": "6"
      }
    ]
  },
  "dbms-u3-t2": {
    "notesMarkdown": "# Integrity Constraints\n\n## Why constraints?\nRules that the DBMS enforces so invalid data never enters the database.\n\n## Types\n| Constraint | Rule | SQL |\n|---|---|---|\n| Domain | Value must belong to the attribute's domain (type, range) | data types, CHECK, NOT NULL, DEFAULT |\n| Key | Candidate key values must be unique | UNIQUE, PRIMARY KEY |\n| Entity integrity | Primary key can **never be NULL** | PRIMARY KEY |\n| Referential integrity | A foreign key value must match an existing referenced key, or be NULL | FOREIGN KEY … REFERENCES |\n\n```sql\nCREATE TABLE Enrollment (\n  RollNo   INT REFERENCES Student(RollNo) ON DELETE CASCADE,\n  CourseID VARCHAR(10) REFERENCES Course(CourseID),\n  Marks    INT CHECK (Marks BETWEEN 0 AND 100),\n  PRIMARY KEY (RollNo, CourseID)\n);\n```\n\n## Referential actions (what happens when the referenced row is deleted/updated)\n- **RESTRICT / NO ACTION** — reject the delete.\n- **CASCADE** — delete/update the referencing rows too.\n- **SET NULL** — set the foreign key to NULL.\n- **SET DEFAULT** — set it to the default value.\n\n## Example of a violation\nStudent 5 does not exist → `INSERT INTO Enrollment VALUES (5, 'DBMS', 80)` is rejected (referential integrity).\n\n## Exam angle (4–6 marks)\n\"Explain entity integrity and referential integrity with examples\" — define each, show two tables with a PK–FK link, and give one valid and one invalid insert.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Entity integrity states that:",
        "options": [
          "FK must match a PK",
          "Primary key cannot be NULL",
          "Values must be atomic",
          "Domains must be numeric"
        ],
        "correctIndex": 1,
        "explanation": "A NULL PK could not identify the row."
      },
      {
        "id": "q2",
        "prompt": "ON DELETE CASCADE means deleting a parent row will:",
        "options": [
          "Be rejected",
          "Delete the referencing child rows",
          "Set child FKs to NULL",
          "Do nothing"
        ],
        "correctIndex": 1,
        "explanation": "The delete cascades to children."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "A foreign key value may be NULL if the column allows it.",
        "correctIndex": 0,
        "explanation": "NULL means 'not related'; it does not violate referential integrity."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain entity integrity and referential integrity with examples.",
        "marks": "6"
      }
    ]
  },
  "dbms-u3-t3": {
    "notesMarkdown": "# Features of Good Relational Design and Anomalies\n\n## A bad design\n```\nSTUDENT_COURSE(RollNo, Name, CourseID, CourseName, Faculty)\n 1  Asha  C1  DBMS  Patil\n 1  Asha  C2  ADS   Joshi\n 2  Ravi  C1  DBMS  Patil      <- 'DBMS, Patil' repeated\n```\n\n## Anomalies\n| Anomaly | Problem | Example |\n|---|---|---|\n| Insertion | Cannot insert one fact without another | New course C3 cannot be added until a student enrols |\n| Update | Same fact stored many times; updating one copy leaves others wrong | Changing C1's faculty must touch every C1 row |\n| Deletion | Deleting one fact loses another | If Ravi (only student of some course) leaves, the course info disappears |\n\n## Features of a good relational design\n1. Each fact stored **once** — minimal redundancy.\n2. **No insertion, update or deletion anomalies.**\n3. **Atomic** attribute values.\n4. Meaningful keys and correct data types.\n5. Relationships expressed through foreign keys.\n6. **Lossless-join decomposition** — joining decomposed tables gives back exactly the original data.\n7. **Dependency preservation** — every functional dependency can still be checked within one table.\n\n## The fix\nDecompose: STUDENT(RollNo, Name), COURSE(CourseID, CourseName, Faculty), ENROLLS(RollNo, CourseID). This process is **normalization**.\n\n## Exam angle (6 marks)\n\"Explain insertion, deletion and update anomalies\" — one bad table + one line example per anomaly + the decomposed fix.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Not being able to add a course until a student enrols is a(n):",
        "options": [
          "Update anomaly",
          "Insertion anomaly",
          "Deletion anomaly",
          "Join anomaly"
        ],
        "correctIndex": 1,
        "explanation": "A fact cannot be inserted on its own."
      },
      {
        "id": "q2",
        "type": "truefalse",
        "prompt": "A lossless decomposition may produce extra (spurious) rows when the tables are joined back.",
        "correctIndex": 1,
        "explanation": "Lossless means the join reproduces exactly the original relation."
      },
      {
        "id": "q3",
        "prompt": "The main cause of anomalies is:",
        "options": [
          "Too many indexes",
          "Redundancy",
          "Too many users",
          "Lack of views"
        ],
        "correctIndex": 1,
        "explanation": "Repeated facts lead to anomalies."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain insertion, deletion and update anomalies.",
        "marks": "6"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain the features of a good relational database design.",
        "marks": "4"
      }
    ]
  },
  "dbms-u3-t4": {
    "notesMarkdown": "# Functional Dependencies\n\n## Definition\n**X → Y** (X functionally determines Y): if two tuples agree on X, they must agree on Y. X is the **determinant**.\nExample: RollNo → Name, DeptID (one roll number → one name and department).\n\n## Types\n- **Trivial:** Y ⊆ X (e.g. {RollNo, Name} → Name).\n- **Non-trivial:** Y ⊄ X.\n- **Full FD:** Y depends on the whole of X, not on any proper subset.\n- **Partial FD:** Y depends on part of a composite key — {RollNo, CourseID} → Name is partial because RollNo → Name.\n- **Transitive FD:** X → Y and Y → Z (Y not a key) gives X → Z — RollNo → DeptID → DeptName.\n\n## Armstrong's axioms\n1. **Reflexivity:** if Y ⊆ X then X → Y.\n2. **Augmentation:** if X → Y then XZ → YZ.\n3. **Transitivity:** if X → Y and Y → Z then X → Z.\nDerived rules: **union** (X→Y, X→Z ⇒ X→YZ), **decomposition** (X→YZ ⇒ X→Y), **pseudo-transitivity** (X→Y, WY→Z ⇒ WX→Z).\n\n## Attribute closure X⁺ — finding keys\nStart with X; repeatedly add the right side of any FD whose left side is already inside.\n```\nR(A, B, C, D),  F = { A → B, B → C, C → D }\nA+ = {A} → {A,B} → {A,B,C} → {A,B,C,D}  = all attributes\n⇒ A is a candidate key.\n```\nX is a super key iff X⁺ contains all attributes; a candidate key if, in addition, no proper subset does.\n\n## Exam angle (4–6 marks)\n\"What is a functional dependency? Explain with an example\" — definition + types (full, partial, transitive) + Armstrong's axioms. Practise one closure question.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "{RollNo, CourseID} → Name when RollNo → Name holds is a:",
        "options": [
          "Full dependency",
          "Partial dependency",
          "Trivial dependency",
          "Multivalued dependency"
        ],
        "correctIndex": 1,
        "explanation": "Name depends on only part of the composite key."
      },
      {
        "id": "q2",
        "prompt": "If X → Y and Y → Z then X → Z. This axiom is:",
        "options": [
          "Reflexivity",
          "Augmentation",
          "Transitivity",
          "Union"
        ],
        "correctIndex": 2,
        "explanation": "Transitivity."
      },
      {
        "id": "q3",
        "type": "fill",
        "prompt": "For R(A,B,C) with A → B and B → C, the closure A⁺ = {A, B, ____}.",
        "answers": [
          "C"
        ],
        "explanation": "A → B, then B → C."
      },
      {
        "id": "q4",
        "type": "truefalse",
        "prompt": "A → A is a trivial functional dependency.",
        "correctIndex": 0,
        "explanation": "The right side is a subset of the left."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "What is a functional dependency? Explain with an example.",
        "marks": "4"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "State Armstrong's axioms.",
        "marks": "4"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "Given R(A,B,C,D) and F = {A→B, B→C, C→D}, find A⁺ and a candidate key.",
        "marks": "4"
      }
    ]
  },
  "dbms-u3-t5": {
    "notesMarkdown": "# Normalization — 1NF, 2NF and 3NF\n\n## What and why\n**Normalization** = decomposing relations, using functional dependencies, to reduce redundancy and remove anomalies — while keeping the decomposition lossless.\n\n## 1NF — atomic values\nA relation is in 1NF if every attribute holds **single, atomic values** (no repeating groups or lists).\n```\nNOT 1NF:  STUDENT(RollNo, Name, Phones = '98..., 97...')\n1NF:      STUDENT(RollNo, Name)  +  STUDENT_PHONE(RollNo, Phone)\n```\n\n## 2NF — no partial dependency\nIn 1NF **and** every non-prime attribute is **fully** dependent on every candidate key (matters only when a key is composite).\n\n## 3NF — no transitive dependency\nIn 2NF **and** no non-prime attribute is transitively dependent on a key.\nFormal test: for every non-trivial X → A, **X is a super key or A is a prime attribute**.\n\n## Worked example\n```\nR(RollNo, CourseID, Name, DeptID, DeptName, Marks)\nKey: (RollNo, CourseID)\nFDs: RollNo → Name, DeptID\n     DeptID → DeptName\n     (RollNo, CourseID) → Marks\n\n1NF: yes (all atomic)\n2NF: NO — Name, DeptID, DeptName depend on RollNo alone (partial)\n  → STUDENT(RollNo, Name, DeptID, DeptName)\n    RESULT(RollNo, CourseID, Marks)\n3NF: STUDENT has RollNo → DeptID → DeptName (transitive)\n  → STUDENT(RollNo, Name, DeptID)\n    DEPT(DeptID, DeptName)\n    RESULT(RollNo, CourseID, Marks)          all in 3NF (and BCNF)\n```\n\n## Summary table\n| Form | Condition | Removes |\n|---|---|---|\n| 1NF | Atomic values | Repeating groups |\n| 2NF | 1NF + no partial dependency | Partial dependency |\n| 3NF | 2NF + no transitive dependency | Transitive dependency |\n\n## Exam angle (6–8 marks)\nMethod examiners reward: **write R → find candidate key(s) → list FDs → identify partial/transitive FDs → decompose step by step → name the normal form of each resulting table.**\n\n## Common confusions\n- A relation with a **single-attribute** key that is in 1NF is automatically in 2NF.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "2NF removes:",
        "options": [
          "Repeating groups",
          "Partial dependency",
          "Transitive dependency",
          "All dependencies"
        ],
        "correctIndex": 1,
        "explanation": "Non-prime attributes must depend on the whole key."
      },
      {
        "id": "q2",
        "prompt": "RollNo → DeptID → DeptName violates:",
        "options": [
          "1NF",
          "2NF",
          "3NF",
          "None"
        ],
        "correctIndex": 2,
        "explanation": "A transitive dependency of a non-prime attribute violates 3NF."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "A 1NF relation whose only candidate key is a single attribute is always in 2NF.",
        "correctIndex": 0,
        "explanation": "Partial dependency needs a composite key."
      },
      {
        "id": "q4",
        "type": "fill",
        "prompt": "A column containing a list of phone numbers violates ____.",
        "answers": [
          "1NF",
          "first normal form"
        ],
        "explanation": "Values must be atomic."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Define normalization and explain its need.",
        "marks": "4"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain 1NF, 2NF and 3NF with examples.",
        "marks": "8"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Normalize a given relation up to 3NF using the functional dependencies provided.",
        "marks": "8"
      }
    ]
  },
  "dbms-u3-t6": {
    "notesMarkdown": "# Boyce-Codd Normal Form (BCNF)\n\n## Definition\nR is in **BCNF** if, for every non-trivial FD **X → Y**, **X is a super key**. (Every determinant is a candidate key.)\n\n## BCNF vs 3NF\n3NF allows X → A when A is a **prime attribute**; BCNF does not. So BCNF is **stricter**: every BCNF relation is in 3NF, but not vice versa.\n\n## Example: in 3NF but not BCNF\n```\nTEACHES(Student, Subject, Teacher)\nFDs: (Student, Subject) → Teacher\n     Teacher → Subject           (each teacher teaches one subject)\nCandidate keys: (Student, Subject), (Student, Teacher)\nAll attributes are prime  ⇒  3NF holds\nTeacher → Subject, but Teacher is not a super key  ⇒  NOT BCNF\n\nDecompose:  T1(Teacher, Subject)   T2(Student, Teacher)    both BCNF\n```\nTrade-off: the FD (Student, Subject) → Teacher can no longer be checked in a single table — **BCNF decomposition may not preserve dependencies**, whereas 3NF can always be achieved losslessly *and* dependency-preserving.\n\n## Comparison\n| Point | 3NF | BCNF |\n|---|---|---|\n| Condition for X → A | X super key **or** A prime | X super key |\n| Strictness | Less strict | Stricter |\n| Redundancy | A little may remain | Less |\n| Dependency preservation | Always achievable | Not always |\n\n## Exam angle (6 marks)\n\"Explain BCNF and compare it with 3NF\" — definition, the TEACHES example and the comparison table.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "In BCNF, the left side of every non-trivial FD must be:",
        "options": [
          "A prime attribute",
          "A super key",
          "A foreign key",
          "Atomic"
        ],
        "correctIndex": 1,
        "explanation": "Every determinant must be a super key."
      },
      {
        "id": "q2",
        "type": "truefalse",
        "prompt": "Every relation in BCNF is also in 3NF.",
        "correctIndex": 0,
        "explanation": "BCNF is stricter than 3NF."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "BCNF decomposition always preserves all functional dependencies.",
        "correctIndex": 1,
        "explanation": "Lossless is always possible, dependency preservation is not."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain BCNF and compare it with 3NF.",
        "marks": "6"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain decomposition and the role of functional dependencies.",
        "marks": "6"
      }
    ]
  },
  "dbms-u4-t1": {
    "notesMarkdown": "# Transaction Concept, ACID Properties and Transaction States\n\n## Transaction\nA **transaction** is a logical unit of work — a sequence of read/write operations that must execute as one whole.\n```\nT: transfer Rs 500 from A to B\n  read(A); A := A - 500; write(A);\n  read(B); B := B + 500; write(B);\n  commit\n```\n\n## ACID properties\n| Property | Meaning | Transfer example | Ensured by |\n|---|---|---|---|\n| **A**tomicity | All operations or none | Never debit A without crediting B | Recovery manager (undo log) |\n| **C**onsistency | Takes DB from one valid state to another | A + B is the same before and after | Programmer + integrity constraints |\n| **I**solation | Concurrent transactions don't see each other's partial results | Another user never sees money \"in transit\" | Concurrency control |\n| **D**urability | Committed changes survive failures | After commit, the transfer persists through a crash | Recovery manager (redo log) |\n\n## Transaction states\n```\n                    ┌──────────────────────┐\n  begin ──► ACTIVE ─┤ last statement done  ├─► PARTIALLY COMMITTED ──► COMMITTED\n               │    └──────────────────────┘            │\n               │ error                                   │ failure while writing\n               ▼                                         ▼\n            FAILED ─────────── rollback ───────────►  ABORTED\n                                             (restart or kill the transaction)\n```\n- **Active** — executing.\n- **Partially committed** — final statement executed, changes may still be in memory.\n- **Committed** — changes safely recorded; now permanent.\n- **Failed** — normal execution can't proceed.\n- **Aborted** — rolled back; DB restored to the state before the transaction. It may be **restarted** or **killed**.\n\n## Exam angle (6 marks)\n\"Define transaction and explain ACID\" + \"Explain transaction states with a diagram\" are the two most predictable Unit IV questions. Use the bank-transfer example throughout.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Which ACID property ensures committed data survives a crash?",
        "options": [
          "Atomicity",
          "Consistency",
          "Isolation",
          "Durability"
        ],
        "correctIndex": 3,
        "explanation": "Durability."
      },
      {
        "id": "q2",
        "prompt": "After executing its final statement, a transaction enters:",
        "options": [
          "Committed",
          "Partially committed",
          "Aborted",
          "Failed"
        ],
        "correctIndex": 1,
        "explanation": "It becomes committed only once changes are safely recorded."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "Atomicity means a transaction executes either completely or not at all.",
        "correctIndex": 0,
        "explanation": "All-or-nothing."
      },
      {
        "id": "q4",
        "type": "fill",
        "prompt": "The property ensuring transactions do not see each other's intermediate results is ____.",
        "answers": [
          "isolation"
        ],
        "explanation": "Isolation."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Define transaction and explain the ACID properties.",
        "marks": "6"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain transaction states with a diagram.",
        "marks": "6"
      }
    ]
  },
  "dbms-u4-t2": {
    "notesMarkdown": "# Schedules and Serializability\n\n## Schedule\nThe chronological order in which operations of concurrent transactions execute, **preserving the order within each transaction**.\n- **Serial schedule:** one transaction completes before the next starts — always correct, but no concurrency.\n- **Concurrent (non-serial) schedule:** operations interleave — better throughput, but may be incorrect.\n\n## Serializable schedule\nA concurrent schedule whose effect equals **some serial schedule** of the same transactions.\n\n## Conflicting operations\nTwo operations conflict if they: (1) belong to different transactions, (2) access the same item, (3) **at least one is a write**.\n| | Ti: read(X) | Ti: write(X) |\n|---|---|---|\n| **Tj: read(X)** | no conflict | conflict |\n| **Tj: write(X)** | conflict | conflict |\n\n## Conflict serializability — precedence graph test\n1. One node per transaction.\n2. Edge **Ti → Tj** if an operation of Ti conflicts with a **later** operation of Tj.\n3. **No cycle ⇒ conflict serializable**; a topological order gives the equivalent serial schedule.\n\n```\nS:  T1: R(A)              W(A)\n    T2:        R(A)  W(A)\nConflicts: T1.R(A) before T2.W(A)  → T1 → T2\n           T2.R(A) before T1.W(A)  → T2 → T1\n           T2.W(A) before T1.W(A)  → T2 → T1\nGraph:  T1 ⇄ T2   (cycle)  ⇒  NOT conflict serializable\n```\n\n## View serializability\nS and S′ are **view equivalent** if: (1) the same transactions read the **initial** value of each item, (2) every read reads the value written by the **same** transaction, (3) the same transaction performs the **final write** of each item.\n- Every conflict-serializable schedule is view serializable, but not vice versa — view-serializable-only schedules contain **blind writes** (a write without a preceding read).\n\n## Exam angle (6–8 marks)\n\"Check whether the schedule is conflict serializable using a precedence graph\" — list conflicting pairs, draw the graph, look for a cycle, give the equivalent serial order.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Two operations conflict if they access the same item, are from different transactions and:",
        "options": [
          "Both are reads",
          "At least one is a write",
          "Both are commits",
          "They are adjacent"
        ],
        "correctIndex": 1,
        "explanation": "Read–read never conflicts."
      },
      {
        "id": "q2",
        "type": "truefalse",
        "prompt": "If the precedence graph has a cycle, the schedule is not conflict serializable.",
        "correctIndex": 0,
        "explanation": "Acyclic ⇔ conflict serializable."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "Every view-serializable schedule is conflict serializable.",
        "correctIndex": 1,
        "explanation": "It is the other way round; blind writes make the difference."
      },
      {
        "id": "q4",
        "prompt": "A serial schedule:",
        "options": [
          "Interleaves operations",
          "Runs transactions one after another",
          "Is never serializable",
          "Needs locks"
        ],
        "correctIndex": 1,
        "explanation": "No interleaving."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Differentiate serial and concurrent schedules.",
        "marks": "4"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "What is serializability? Explain conflict serializability using a precedence graph.",
        "marks": "8"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain view serializability.",
        "marks": "6"
      }
    ]
  },
  "dbms-u4-t3": {
    "notesMarkdown": "# Recoverable Schedules, Cascading Rollback and Cascadeless Schedules\n\n## Recoverable schedule\nIf **Tj reads a value written by Ti**, then **Ti must commit before Tj commits**.\n```\nNon-recoverable:\n  T1: W(A)                      ...  ABORT\n  T2:        R(A)  COMMIT\nT2 committed after reading T1's dirty value; when T1 aborts, T2 cannot be undone.\n\nRecoverable: move T2's COMMIT after T1's commit.\n```\n\n## Cascading rollback\nOne transaction's failure forces a chain of rollbacks:\n```\nT1: W(A) ............................. ABORT\nT2:       R(A) W(B) ..........  (must roll back)\nT3:                  R(B) ....  (must roll back too)\n```\nCostly — lots of work is undone.\n\n## Cascadeless schedule\nEvery transaction reads only values written by **committed** transactions → no cascading rollbacks. Every cascadeless schedule is recoverable.\n\n## Strict schedule\nNo transaction may **read or write** an item until the last transaction that wrote it has committed or aborted. Strict ⊂ cascadeless ⊂ recoverable. Strict 2PL produces strict schedules.\n\n```\n ┌──────────── Recoverable ───────────┐\n │  ┌────── Cascadeless ───────┐       │\n │  │  ┌── Strict ──┐          │       │\n │  │  │            │          │       │\n │  │  └────────────┘          │       │\n │  └──────────────────────────┘       │\n └─────────────────────────────────────┘\n```\n\n## Exam angle (6 marks)\n\"Differentiate recoverable and non-recoverable schedules\" / \"Explain cascading rollback and cascadeless schedules\" — one small schedule example for each.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "In a recoverable schedule, if T2 reads data written by T1:",
        "options": [
          "T2 commits first",
          "T1 commits before T2 commits",
          "Both abort",
          "T1 must restart"
        ],
        "correctIndex": 1,
        "explanation": "Commit order must follow the reads-from order."
      },
      {
        "id": "q2",
        "type": "truefalse",
        "prompt": "A cascadeless schedule reads only committed data.",
        "correctIndex": 0,
        "explanation": "That is why there is never a cascading rollback."
      },
      {
        "id": "q3",
        "prompt": "Which set is the smallest?",
        "options": [
          "Recoverable",
          "Cascadeless",
          "Strict",
          "All schedules"
        ],
        "correctIndex": 2,
        "explanation": "Strict ⊂ cascadeless ⊂ recoverable."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Differentiate recoverable and non-recoverable schedules.",
        "marks": "4"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain cascading rollback and cascadeless schedules.",
        "marks": "6"
      }
    ]
  },
  "dbms-u4-t4": {
    "notesMarkdown": "# Concurrency Control and Concurrency Problems\n\n## Why concurrency control?\nRunning transactions concurrently improves throughput and response time, but uncontrolled interleaving breaks **isolation** and **consistency**. Concurrency control makes concurrent execution equivalent to a serializable one.\n\n## Classic problems\n**1. Lost update** — one write overwrites another.\n```\nT1: R(A)=100            A=A-50 W(A)=50\nT2:          R(A)=100                    A=A+20 W(A)=120   ← T1's update is lost\n```\n**2. Dirty read (uncommitted dependency)** — reading another transaction's uncommitted write, which is later rolled back.\n**3. Non-repeatable read (inconsistent analysis)** — the same row is read twice with different values because another transaction updated it in between.\n**4. Phantom read** — re-running a condition-based query returns new or missing rows because another transaction inserted or deleted rows.\n\n## Techniques\n- **Lock-based protocols** (2PL, strict 2PL) — next topic.\n- Timestamp ordering, optimistic (validation) methods, multiversion — beyond this syllabus, but worth naming.\n\n## SQL isolation levels (link to the problems)\n| Level | Dirty read | Non-repeatable read | Phantom |\n|---|---|---|---|\n| Read uncommitted | possible | possible | possible |\n| Read committed | no | possible | possible |\n| Repeatable read | no | no | possible |\n| Serializable | no | no | no |\n\n## Exam angle (6 marks)\n\"Why is concurrency control required? Explain common concurrency problems\" — one timeline per problem.\n\n## Case study — buying the last item\nTwo customers read stock = 1 at the same time; both decrement and both orders succeed → oversold (lost update). Fix: lock the stock row (`SELECT … FOR UPDATE`) inside a transaction, check, decrement, commit.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "T1 reads a value written by T2, and T2 then rolls back. This is a:",
        "options": [
          "Lost update",
          "Dirty read",
          "Phantom read",
          "Deadlock"
        ],
        "correctIndex": 1,
        "explanation": "Reading uncommitted data."
      },
      {
        "id": "q2",
        "prompt": "Re-running a query returns an extra row inserted by another transaction. This is a:",
        "options": [
          "Phantom read",
          "Dirty read",
          "Lost update",
          "Blind write"
        ],
        "correctIndex": 0,
        "explanation": "Phantoms come from inserts and deletes."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "The SERIALIZABLE isolation level prevents dirty, non-repeatable and phantom reads.",
        "correctIndex": 0,
        "explanation": "It is the strictest level."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Why is concurrency control required? Explain common concurrency problems.",
        "marks": "6"
      }
    ]
  },
  "dbms-u4-t5": {
    "notesMarkdown": "# Lock-Based Protocols — Shared/Exclusive Locks, 2PL, Strict 2PL, Deadlock\n\n## Lock modes\n- **Shared (S) lock** — for reading. Many transactions can hold S on the same item.\n- **Exclusive (X) lock** — for writing (and reading). Only one transaction, and no S locks alongside it.\n\n| Held \\ Requested | S | X |\n|---|---|---|\n| S | ✔ compatible | ✘ |\n| X | ✘ | ✘ |\n\n## Two-Phase Locking (2PL)\n```\n locks held\n   ▲        lock point\n   │          /\\\n   │         /  \\\n   │ growing/    \\ shrinking\n   │       /      \\\n   └──────────────────► time\n```\n1. **Growing phase** — acquire locks, release none.\n2. **Shrinking phase** — release locks, acquire none.\nOnce a transaction releases its first lock it can never lock again. **2PL guarantees conflict serializability** (order = order of lock points).\nDrawbacks: does **not** prevent deadlock, and does not prevent cascading rollback.\n\n## Variants\n- **Strict 2PL** — hold all **X** locks until commit/abort → no cascading rollback (strict schedules).\n- **Rigorous 2PL** — hold **all** locks until commit/abort.\n\n## Deadlock\n```\nT1: X(A) ........ waits for B\nT2: X(B) ........ waits for A        →  cycle in the wait-for graph\n```\nHandling:\n- **Prevention** — wait-die / wound-wait (timestamps), or lock everything in advance.\n- **Detection** — build a **wait-for graph**; a cycle means deadlock → abort a victim.\n- **Timeout** — abort transactions that wait too long.\n\n## Exam angle (6–8 marks)\n\"Explain two-phase locking and strict 2PL\" — the growing/shrinking graph, the rules, what each guarantees, and the deadlock limitation.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Which locks can several transactions hold on the same item at once?",
        "options": [
          "Exclusive",
          "Shared",
          "Both",
          "Neither"
        ],
        "correctIndex": 1,
        "explanation": "Shared locks are mutually compatible."
      },
      {
        "id": "q2",
        "prompt": "In 2PL, after the first unlock a transaction:",
        "options": [
          "Can lock again",
          "Cannot acquire new locks",
          "Must commit immediately",
          "Must abort"
        ],
        "correctIndex": 1,
        "explanation": "That is the shrinking phase."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "Basic 2PL prevents deadlocks.",
        "correctIndex": 1,
        "explanation": "2PL ensures serializability but deadlocks can still occur."
      },
      {
        "id": "q4",
        "type": "fill",
        "prompt": "Strict 2PL holds all ____ locks until the transaction commits or aborts.",
        "answers": [
          "exclusive",
          "X",
          "write"
        ],
        "explanation": "This prevents cascading rollback."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain shared and exclusive locks.",
        "marks": "4"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain two-phase locking and strict two-phase locking.",
        "marks": "8"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "What is a deadlock? How is it detected using a wait-for graph?",
        "marks": "4"
      }
    ]
  },
  "dbms-u5-t1": {
    "notesMarkdown": "# Introduction to NoSQL and NoSQL Data Models\n\n## What is NoSQL?\n\"**Not only SQL**\" — databases using non-relational data models, designed for huge volume, high velocity, flexible schemas and **horizontal scaling** (adding more servers) across clusters.\n\n## Why NoSQL? (need)\n- Big data volume and velocity (social media, IoT, logs).\n- Semi-structured / changing data — a fixed schema is a burden.\n- Scale-out on cheap commodity servers instead of one huge machine.\n- High availability with replication across regions.\n\n## Four data models\n| Model | Storage idea | Examples | Typical use |\n|---|---|---|---|\n| **Key-value** | key → opaque value (a hash table) | Redis, DynamoDB | Caching, sessions, shopping carts |\n| **Document** | key → JSON/BSON document; can query inside it | MongoDB, CouchDB | Catalogues, user profiles, CMS |\n| **Wide-column (column-family)** | rows with flexible columns grouped into families | Cassandra, HBase | Time series, huge write-heavy data |\n| **Graph** | nodes + edges with properties | Neo4j | Social networks, recommendations, fraud detection |\n\n```\nKey-value:   \"user:101\"  →  \"{...blob...}\"\nDocument:    { _id: 101, name: \"Asha\", subjects: [\"DBMS\", \"ADS\"] }\nColumn-fam:  row 101 | profile:{name, city} | stats:{posts, likes}\nGraph:       (Asha) -[FRIEND]-> (Ravi) -[LIKES]-> (Post 7)\n```\n\n## Exam angle (6–8 marks)\n\"Explain key-value, document, wide-column and graph data models\" — a small example and one use case each.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Which NoSQL model best suits a friend-of-friend recommendation feature?",
        "options": [
          "Key-value",
          "Document",
          "Graph",
          "Wide-column"
        ],
        "correctIndex": 2,
        "explanation": "Relationships are first-class in graph databases."
      },
      {
        "id": "q2",
        "prompt": "MongoDB is a ____ database.",
        "options": [
          "Key-value",
          "Document",
          "Graph",
          "Relational"
        ],
        "correctIndex": 1,
        "explanation": "It stores BSON documents."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "NoSQL databases typically scale horizontally by adding servers.",
        "correctIndex": 0,
        "explanation": "Scale-out is a key motivation."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Define NoSQL database and explain its need.",
        "marks": "4"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain key-value, document, wide-column and graph data models.",
        "marks": "8"
      }
    ]
  },
  "dbms-u5-t2": {
    "notesMarkdown": "# SQL vs NoSQL\n\n## Comparison\n| Point | SQL (relational) | NoSQL |\n|---|---|---|\n| Data model | Tables with rows and columns | Key-value, document, column-family, graph |\n| Schema | Fixed, predefined | Flexible / schema-less |\n| Relationships | Foreign keys and JOINs | Embedding, references, graph edges |\n| Query language | Standard SQL | Product-specific APIs (e.g. MongoDB query language) |\n| Scaling | Mainly vertical (bigger server) | Horizontal (more servers, sharding) |\n| Transactions | Strong ACID | Often BASE / tunable consistency (many now support ACID too) |\n| Best for | Structured data, complex queries, strict integrity (banking) | Big, fast-changing, semi-structured data (social, IoT, catalogues) |\n| Examples | MySQL, Oracle, PostgreSQL | MongoDB, Cassandra, Redis, Neo4j |\n\n## Choosing\n- Banking or an exam-results system → **SQL** (integrity, joins, ACID).\n- Product catalogue with varying attributes, or a user activity feed → **NoSQL document**.\n- Many real systems use **both** (\"polyglot persistence\").\n\n## Exam angle (6 marks)\n\"Compare SQL and NoSQL databases\" — table with 6–8 rows + one example of when to choose each.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Which typically uses a fixed schema?",
        "options": [
          "MongoDB",
          "Cassandra",
          "MySQL",
          "Redis"
        ],
        "correctIndex": 2,
        "explanation": "Relational databases define the schema up front."
      },
      {
        "id": "q2",
        "type": "truefalse",
        "prompt": "Relational databases mainly scale vertically.",
        "correctIndex": 0,
        "explanation": "Traditionally by adding power to one server."
      },
      {
        "id": "q3",
        "prompt": "For a bank's account balances, the better default choice is:",
        "options": [
          "Graph DB",
          "Relational DB with ACID",
          "Key-value cache",
          "Document store without transactions"
        ],
        "correctIndex": 1,
        "explanation": "Money needs strict consistency and integrity."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Compare SQL and NoSQL databases.",
        "marks": "6"
      }
    ]
  },
  "dbms-u5-t3": {
    "notesMarkdown": "# CAP Theorem and BASE Properties\n\n## CAP theorem (Brewer)\nIn a **distributed** data store, when a **network partition** happens, the system must choose between **consistency** and **availability** — it cannot guarantee both.\n- **C — Consistency:** every read sees the latest write (or returns an error).\n- **A — Availability:** every request to a non-failing node gets a (non-error) response.\n- **P — Partition tolerance:** the system keeps working despite lost messages between nodes.\n\nPartitions cannot be avoided in real networks, so the practical choice is **CP or AP during a partition**.\n```\n          C\n         / \\\n     CP /   \\ CA (single site — no partition to tolerate)\n       /     \\\n      P ----- A\n          AP\n```\n| Type | Behaviour during a partition | Examples |\n|---|---|---|\n| CP | Refuses or delays some requests to stay consistent | MongoDB (default config), HBase |\n| AP | Answers every request; data may be temporarily stale | Cassandra, CouchDB, DynamoDB |\n| CA | Only meaningful without partitions (single node) | Traditional RDBMS on one server |\n\n## BASE (the NoSQL counterpart of ACID)\n- **Basically Available** — the system responds even if parts are failing.\n- **Soft state** — state may change over time while replicas sync, even without new input.\n- **Eventual consistency** — with no new updates, all replicas eventually converge to the same value.\n\n## ACID vs BASE\n| ACID | BASE |\n|---|---|\n| Strong consistency | Eventual consistency |\n| Pessimistic, correctness first | Optimistic, availability first |\n| Typical of RDBMS | Typical of many NoSQL systems |\n\n## Exam angle (6 marks)\n\"Explain the CAP theorem\" — define C, A, P, the triangle, and say clearly that the trade-off is between C and A **during a partition**.\n\n## Common confusions\n- CAP's \"consistency\" (latest write is visible everywhere) is **not** the same as ACID's \"consistency\" (integrity constraints hold).\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "During a network partition, CAP says a distributed system must choose between:",
        "options": [
          "C and P",
          "A and P",
          "C and A",
          "ACID and BASE"
        ],
        "correctIndex": 2,
        "explanation": "P is forced on you; choose C or A."
      },
      {
        "id": "q2",
        "type": "fill",
        "prompt": "In BASE, 'E' stands for eventual ____.",
        "answers": [
          "consistency"
        ],
        "explanation": "Replicas converge over time."
      },
      {
        "id": "q3",
        "type": "truefalse",
        "prompt": "Cassandra is generally classified as an AP system.",
        "correctIndex": 0,
        "explanation": "It favours availability with tunable consistency."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain the CAP theorem.",
        "marks": "6"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain BASE properties.",
        "marks": "4"
      }
    ]
  },
  "dbms-u5-t4": {
    "notesMarkdown": "# MongoDB — Database, Collection, Document and CRUD Operations\n\n## Structure\n| RDBMS | MongoDB |\n|---|---|\n| Database | Database |\n| Table | **Collection** |\n| Row | **Document** (BSON — binary JSON) |\n| Column | Field |\n| Primary key | `_id` (auto-generated ObjectId if not given) |\n| Join | Embedding or `$lookup` |\n\n```js\n// database: college   collection: students\n{\n  \"_id\": ObjectId(\"...\"),\n  \"rollNo\": 101,\n  \"name\": \"Asha\",\n  \"city\": \"Pune\",\n  \"subjects\": [\"DBMS\", \"ADS\"],              // array\n  \"address\": { \"pin\": 411001 }              // embedded document\n}\n```\nDocuments in the same collection may have **different fields** (flexible schema).\n\n## CRUD\n```js\nuse college                                     // switch/create database\n\n// CREATE\ndb.students.insertOne({ rollNo: 101, name: \"Asha\", city: \"Pune\" })\ndb.students.insertMany([{ rollNo: 102, name: \"Ravi\" }, { rollNo: 103, name: \"Mira\" }])\n\n// READ\ndb.students.find()                              // all\ndb.students.find({ city: \"Pune\" })              // filter\ndb.students.find({ age: { $gt: 18 } }, { name: 1, _id: 0 })   // condition + projection\ndb.students.findOne({ rollNo: 101 })\ndb.students.find().sort({ name: 1 }).limit(5)\n\n// UPDATE\ndb.students.updateOne({ rollNo: 101 }, { $set: { city: \"Mumbai\" } })\ndb.students.updateMany({ city: \"Pune\" }, { $inc: { age: 1 } })\n\n// DELETE\ndb.students.deleteOne({ rollNo: 101 })\ndb.students.deleteMany({ city: \"Nashik\" })\n```\nQuery operators: `$eq $ne $gt $gte $lt $lte $in $nin`, logical `$and $or $not`. Update operators: `$set $unset $inc $push $pull`.\n\n## Exam angle (6–8 marks)\n\"Explain MongoDB CRUD operations with examples\" — one command per operation, show the filter and the update operator.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "In MongoDB, a collection is comparable to a relational:",
        "options": [
          "Row",
          "Column",
          "Table",
          "Index"
        ],
        "correctIndex": 2,
        "explanation": "Collection ≈ table; document ≈ row."
      },
      {
        "id": "q2",
        "type": "fill",
        "prompt": "The MongoDB update operator that sets a field's value is ____.",
        "answers": [
          "$set",
          "set"
        ],
        "explanation": "e.g. {$set: {city: 'Mumbai'}}."
      },
      {
        "id": "q3",
        "prompt": "Which finds students older than 18?",
        "options": [
          "find({age: >18})",
          "find({age: {$gt: 18}})",
          "find({age > 18})",
          "select age>18"
        ],
        "correctIndex": 1,
        "explanation": "Comparison operators are written as $gt and similar."
      },
      {
        "id": "q4",
        "type": "truefalse",
        "prompt": "Every MongoDB document has an _id field.",
        "correctIndex": 0,
        "explanation": "MongoDB adds an ObjectId if you don't supply one."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Describe MongoDB database, collection and document.",
        "marks": "4"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain MongoDB CRUD operations with examples.",
        "marks": "8"
      }
    ]
  },
  "dbms-u5-t5": {
    "notesMarkdown": "# MongoDB Indexing and Aggregation\n\n## Indexing\nWithout an index MongoDB performs a **collection scan** (reads every document). An index (B-tree) lets it jump to the matching documents.\n```js\ndb.students.createIndex({ rollNo: 1 })               // single field, ascending\ndb.students.createIndex({ city: 1, age: -1 })        // compound\ndb.students.createIndex({ email: 1 }, { unique: true })\ndb.students.getIndexes()\ndb.students.dropIndex({ rollNo: 1 })\ndb.students.find({ rollNo: 101 }).explain(\"executionStats\")   // IXSCAN vs COLLSCAN\n```\nTypes: single-field, compound, multikey (arrays), text, geospatial, hashed, TTL. `_id` is indexed automatically.\n**Pros:** fast queries and sorts. **Cons:** extra storage; slower inserts/updates.\n\n## Aggregation pipeline\nDocuments flow through **stages**; each stage transforms them.\n```js\ndb.students.aggregate([\n  { $match: { city: \"Pune\" } },                              // filter     (WHERE)\n  { $group: { _id: \"$dept\", total: { $sum: 1 },              // group      (GROUP BY)\n              avgAge: { $avg: \"$age\" } } },\n  { $sort:  { total: -1 } },                                 // sort       (ORDER BY)\n  { $limit: 3 }                                              // limit\n])\n```\n| Stage | SQL equivalent |\n|---|---|\n| $match | WHERE / HAVING |\n| $group | GROUP BY + aggregates ($sum, $avg, $min, $max, $count) |\n| $project | SELECT column list |\n| $sort | ORDER BY |\n| $limit / $skip | LIMIT / OFFSET |\n| $lookup | LEFT OUTER JOIN |\n| $unwind | flatten an array into one document per element |\n\n## Exam angle (6 marks)\n\"Explain the MongoDB aggregation pipeline with an example\" — the pipeline above + the stage table.\n",
    "quiz": [
      {
        "id": "q1",
        "prompt": "Which aggregation stage filters documents?",
        "options": [
          "$group",
          "$match",
          "$project",
          "$sort"
        ],
        "correctIndex": 1,
        "explanation": "$match works like WHERE."
      },
      {
        "id": "q2",
        "prompt": "Without a suitable index MongoDB performs a:",
        "options": [
          "IXSCAN",
          "COLLSCAN",
          "JOIN",
          "Shard"
        ],
        "correctIndex": 1,
        "explanation": "A collection scan reads every document."
      },
      {
        "id": "q3",
        "type": "fill",
        "prompt": "The aggregation stage equivalent to SQL GROUP BY is ____.",
        "answers": [
          "$group",
          "group"
        ],
        "explanation": "$group with an _id key."
      },
      {
        "id": "q4",
        "type": "truefalse",
        "prompt": "Indexes speed up reads but add work to writes.",
        "correctIndex": 0,
        "explanation": "Every write must also update the index."
      }
    ],
    "pyqs": [
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain indexing in MongoDB and state its advantages.",
        "marks": "4"
      },
      {
        "label": "EXPECTED QUESTION",
        "question": "Explain the MongoDB aggregation pipeline with an example.",
        "marks": "6"
      },
      {
        "label": "PRACTICE QUESTION",
        "question": "Suggest a suitable NoSQL model for a social media platform and justify your choice.",
        "marks": "6"
      }
    ]
  }
};
