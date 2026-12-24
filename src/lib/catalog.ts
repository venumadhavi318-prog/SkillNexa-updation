import {
  BarChart3,
  Brain,
  Briefcase,
  Building2,
  Calculator,
  Code2,
  Cog,
  Cpu,
  Database as DatabaseIcon,
  GraduationCap,
  Layers3,
  Target,
  Zap,
} from "lucide-react";

export type Course = {
  id: string;
  title: string;
  category: string;
  level: string;
  lessons: number;
  minutes: number;
  icon: typeof Code2;
  accent: string;
  description: string;
  topics: string[];
  example: string;
  tools: string[];
};

export const courses: Course[] = [
  {
    id: "python",
    title: "Python Foundations",
    category: "Programming",
    level: "Beginner",
    lessons: 24,
    minutes: 180,
    icon: Code2,
    accent: "mint",
    tools: ["Python"],
    description:
      "Build a confident programming foundation through practical, guided exercises.",
    topics: [
      "Variables and input",
      "Conditions and loops",
      "Functions",
      "Lists and dictionaries",
      "Files and OOP",
    ],
    example: `def grade(score):\n    return "Excellent" if score >= 75 else "Keep learning"\n\nprint(grade(88))`,
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    category: "Computer Science",
    level: "Intermediate",
    lessons: 32,
    minutes: 260,
    icon: Layers3,
    accent: "coral",
    tools: ["C++", "Java", "Python"],
    description:
      "Master problem-solving patterns, complexity, arrays, trees, graphs and searching.",
    topics: [
      "Big-O analysis",
      "Arrays and linked lists",
      "Stacks and queues",
      "Trees and graphs",
      "Sorting and searching",
    ],
    example: `function binarySearch(items, target) {\n  let left = 0, right = items.length - 1;\n  while (left <= right) { /* narrow the search */ }\n}`,
  },
  {
    id: "dbms",
    title: "Database Management Systems",
    category: "Data",
    level: "Intermediate",
    lessons: 20,
    minutes: 210,
    icon: DatabaseIcon,
    accent: "blue",
    tools: ["SQL", "MySQL"],
    description:
      "Learn relational design, SQL, normalization, transactions and query thinking.",
    topics: [
      "Relational models",
      "SQL queries",
      "Keys and constraints",
      "Normalization",
      "Transactions and indexing",
    ],
    example: `SELECT course, AVG(score) AS average\nFROM results\nGROUP BY course\nORDER BY average DESC;`,
  },
  {
    id: "web",
    title: "Modern Web Development",
    category: "Development",
    level: "Beginner",
    lessons: 28,
    minutes: 240,
    icon: GraduationCap,
    accent: "gold",
    tools: ["HTML", "CSS", "JavaScript"],
    description:
      "Create responsive interfaces with semantic HTML, CSS, JavaScript and APIs.",
    topics: [
      "Semantic HTML",
      "Responsive CSS",
      "JavaScript fundamentals",
      "DOM and events",
      "Fetch and async patterns",
    ],
    example: `const response = await fetch('/api/courses');\nconst courses = await response.json();\nconsole.log(courses);`,
  },
  {
    id: "java",
    title: "Java & OOP",
    category: "Programming",
    level: "Intermediate",
    lessons: 26,
    minutes: 230,
    icon: Code2,
    accent: "violet",
    tools: ["Java"],
    description:
      "Understand robust object-oriented development from classes to exception handling.",
    topics: [
      "Types and control flow",
      "Methods",
      "Classes and objects",
      "Inheritance",
      "Exceptions and collections",
    ],
    example: `class Student {\n  String name;\n  Student(String name) { this.name = name; }\n}`,
  },
  {
    id: "adaptive",
    title: "CS Diagnostic Lab",
    category: "Adaptive learning",
    level: "All levels",
    lessons: 12,
    minutes: 90,
    icon: Target,
    accent: "pink",
    tools: ["Diagnostics"],
    description:
      "Find prerequisite gaps and recover weak concepts through targeted checkpoints.",
    topics: [
      "Diagnostic baseline",
      "Prerequisite map",
      "Mastery checks",
      "Targeted recovery",
      "Final reassessment",
    ],
    example: `Mastery path\nSet theory → Relations → SQL joins\nArrays → Recursion → Trees`,
  },
  {
    id: "data-analysis",
    title: "Data Analysis with Python",
    category: "Data Science",
    level: "Intermediate",
    lessons: 22,
    minutes: 220,
    icon: BarChart3,
    accent: "blue",
    tools: ["Python", "Pandas", "SQL", "Power BI"],
    description:
      "Clean, explore and visualise real datasets to answer practical questions.",
    topics: [
      "NumPy arrays",
      "Pandas DataFrames",
      "Data cleaning",
      "Visualisation",
      "Dashboards",
    ],
    example: `import pandas as pd\ndf = pd.read_csv("marks.csv")\nprint(df.groupby("branch")["score"].mean())`,
  },
  {
    id: "ml",
    title: "Machine Learning Foundations",
    category: "AI & ML",
    level: "Intermediate",
    lessons: 26,
    minutes: 260,
    icon: Brain,
    accent: "violet",
    tools: ["Python", "scikit-learn", "Jupyter"],
    description:
      "Understand supervised and unsupervised learning and build your first models.",
    topics: [
      "Statistics refresher",
      "Regression",
      "Classification",
      "Clustering",
      "Model evaluation",
    ],
    example: `from sklearn.linear_model import LinearRegression\nmodel = LinearRegression().fit(X_train, y_train)\nprint(model.score(X_test, y_test))`,
  },
  {
    id: "deep-learning",
    title: "Deep Learning & Applied AI",
    category: "AI & ML",
    level: "Advanced",
    lessons: 20,
    minutes: 240,
    icon: Brain,
    accent: "pink",
    tools: ["Python", "TensorFlow", "PyTorch"],
    description:
      "Neural networks, computer vision and language models for AI-focused students.",
    topics: [
      "Neural network basics",
      "Training and loss",
      "CNNs for images",
      "Sequence models",
      "Deploying a model",
    ],
    example: `import torch.nn as nn\nmodel = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 3))`,
  },
  {
    id: "embedded",
    title: "Digital Electronics & Embedded C",
    category: "Electronics",
    level: "Intermediate",
    lessons: 24,
    minutes: 230,
    icon: Cpu,
    accent: "mint",
    tools: ["Embedded C", "Arduino", "Verilog"],
    description:
      "From logic gates to programming microcontrollers that sense and control hardware.",
    topics: [
      "Logic gates and K-maps",
      "Combinational circuits",
      "Flip-flops and counters",
      "Microcontroller basics",
      "Embedded C with sensors",
    ],
    example: `void loop() {\n  int value = analogRead(A0);\n  digitalWrite(13, value > 512 ? HIGH : LOW);\n}`,
  },
  {
    id: "signals",
    title: "Signals & Communication Systems",
    category: "Electronics",
    level: "Intermediate",
    lessons: 20,
    minutes: 210,
    icon: BarChart3,
    accent: "coral",
    tools: ["MATLAB"],
    description:
      "Analyse signals, modulation and communication systems with simulations.",
    topics: [
      "Signal types",
      "Fourier transform",
      "Sampling",
      "AM and FM modulation",
      "Digital communication",
    ],
    example: `t = 0:0.001:1;\nx = sin(2*pi*5*t);\nplot(t, x)`,
  },
  {
    id: "power",
    title: "Electrical Machines & Power Systems",
    category: "Electrical",
    level: "Intermediate",
    lessons: 22,
    minutes: 220,
    icon: Zap,
    accent: "gold",
    tools: ["MATLAB / Simulink"],
    description:
      "Transformers, motors, generators and how power reaches homes and industry.",
    topics: [
      "Circuit laws",
      "Transformers",
      "DC and induction motors",
      "Generation and transmission",
      "Protection systems",
    ],
    example: `Power  P = V × I × cos φ\nExample: 230 V × 5 A × 0.9 = 1035 W`,
  },
  {
    id: "plc",
    title: "PLC & Industrial Automation",
    category: "Electrical",
    level: "Intermediate",
    lessons: 16,
    minutes: 160,
    icon: Cog,
    accent: "blue",
    tools: ["Ladder logic", "SCADA"],
    description:
      "Program controllers that run conveyors, pumps and factory machines.",
    topics: [
      "Sensors and actuators",
      "Ladder logic",
      "Timers and counters",
      "SCADA basics",
      "Safety interlocks",
    ],
    example: `|--[ Start ]--+--[/ Stop ]--( Motor )--|\n|--[ Motor ]--+`,
  },
  {
    id: "cad-civil",
    title: "AutoCAD & Structural Design",
    category: "Civil",
    level: "Beginner",
    lessons: 20,
    minutes: 200,
    icon: Building2,
    accent: "mint",
    tools: ["AutoCAD", "STAAD.Pro"],
    description:
      "Draft building plans and understand how structures carry loads.",
    topics: [
      "2D drafting",
      "Building plans",
      "Loads and supports",
      "Beam design",
      "Structural analysis tools",
    ],
    example: `Bending moment (simply supported, UDL)\nM = w × L² / 8\n10 kN/m × (6 m)² / 8 = 45 kN·m`,
  },
  {
    id: "construction",
    title: "Surveying & Construction Management",
    category: "Civil",
    level: "Intermediate",
    lessons: 18,
    minutes: 180,
    icon: Building2,
    accent: "gold",
    tools: ["Total station", "MS Project"],
    description:
      "Measure sites, estimate quantities and plan construction projects.",
    topics: [
      "Levelling and surveying",
      "Concrete technology",
      "Quantity estimation",
      "Project scheduling",
      "Site safety",
    ],
    example: `Concrete volume = L × B × D\n4 m × 0.3 m × 0.45 m = 0.54 m³`,
  },
  {
    id: "cad-mech",
    title: "CAD/CAM with SolidWorks",
    category: "Mechanical",
    level: "Beginner",
    lessons: 20,
    minutes: 200,
    icon: Cog,
    accent: "coral",
    tools: ["SolidWorks", "AutoCAD", "CNC"],
    description: "Model parts in 3D and prepare them for manufacturing.",
    topics: [
      "Sketching and constraints",
      "3D part modelling",
      "Assemblies",
      "Engineering drawings",
      "CNC basics",
    ],
    example: `Sketch → Extrude → Fillet → Assembly → Drawing\nTolerance: Ø20 ±0.05 mm`,
  },
  {
    id: "thermo",
    title: "Thermodynamics & Manufacturing",
    category: "Mechanical",
    level: "Intermediate",
    lessons: 18,
    minutes: 190,
    icon: Cog,
    accent: "violet",
    tools: ["Steam tables"],
    description:
      "Energy, engines and the processes used to make real products.",
    topics: [
      "Laws of thermodynamics",
      "IC engines",
      "Heat transfer",
      "Casting and welding",
      "Machining",
    ],
    example: `Efficiency η = 1 − T_cold / T_hot\n1 − 300 K / 600 K = 50%`,
  },
  {
    id: "excel-analytics",
    title: "Business Analytics with Excel",
    category: "Business",
    level: "Beginner",
    lessons: 18,
    minutes: 170,
    icon: BarChart3,
    accent: "mint",
    tools: ["Excel", "Power BI"],
    description: "Turn business data into reports, charts and decisions.",
    topics: [
      "Formulas and functions",
      "Pivot tables",
      "Charts",
      "Forecasting",
      "Dashboards",
    ],
    example: `=SUMIFS(Sales[Amount], Sales[Region], "South")`,
  },
  {
    id: "management",
    title: "Marketing & Management Essentials",
    category: "Business",
    level: "Beginner",
    lessons: 16,
    minutes: 150,
    icon: Briefcase,
    accent: "pink",
    tools: ["Canva", "Google Analytics"],
    description:
      "Core management, marketing and digital-marketing skills for business students.",
    topics: [
      "Principles of management",
      "Marketing mix (4Ps)",
      "Digital marketing",
      "Human resources",
      "Business communication",
    ],
    example: `Marketing mix\nProduct · Price · Place · Promotion`,
  },
  {
    id: "accounting",
    title: "Accounting with Tally & Excel",
    category: "Commerce",
    level: "Beginner",
    lessons: 18,
    minutes: 170,
    icon: Calculator,
    accent: "gold",
    tools: ["Tally Prime", "Excel"],
    description:
      "Bookkeeping, GST and financial statements with industry tools.",
    topics: [
      "Journal and ledger",
      "Trial balance",
      "Final accounts",
      "GST basics",
      "Tally vouchers",
    ],
    example: `Assets = Liabilities + Capital\n₹5,00,000 = ₹2,00,000 + ₹3,00,000`,
  },
];

/** Branches offered for each education level in the sign-up form. */
export const educationBranches: Record<string, string[]> = {
  "B.Tech": ["CSE", "CSM", "Data Science", "ECE", "EEE", "Civil", "Mechanical"],
  Degree: ["BCA", "BBA", "B.Sc Computers", "B.Com"],
  Diploma: ["CSE", "ECE", "EEE", "Civil", "Mechanical"],
  "Self learner": ["General"],
};

const branchCourses: Record<string, string[]> = {
  CSE: ["python", "dsa", "dbms", "web", "java", "adaptive"],
  CSM: ["python", "ml", "deep-learning", "dsa", "dbms", "adaptive"],
  "Data Science": ["python", "data-analysis", "ml", "dbms", "dsa", "adaptive"],
  ECE: ["embedded", "signals", "python", "adaptive"],
  EEE: ["power", "plc", "embedded", "adaptive"],
  Civil: ["cad-civil", "construction", "excel-analytics"],
  Mechanical: ["cad-mech", "thermo", "python"],
  BCA: ["python", "java", "web", "dbms", "dsa", "adaptive"],
  BBA: ["excel-analytics", "management", "accounting"],
  "B.Sc Computers": ["python", "dbms", "web", "dsa", "adaptive"],
  "B.Com": ["accounting", "excel-analytics", "management"],
  General: ["python", "web", "dbms", "dsa", "data-analysis", "adaptive"],
};

/** Diploma students get the same branch subjects, with programming-heavy ones trimmed. */
const diplomaSkip = new Set(["deep-learning", "ml"]);

export function coursesFor(
  education?: string | null,
  branch?: string | null,
): Course[] {
  const ids = branchCourses[branch ?? ""] ?? branchCourses["General"]!;
  const allowed =
    education === "Diploma" ? ids.filter((id) => !diplomaSkip.has(id)) : ids;
  return allowed
    .map((id) => courses.find((c) => c.id === id))
    .filter((c): c is Course => Boolean(c));
}
