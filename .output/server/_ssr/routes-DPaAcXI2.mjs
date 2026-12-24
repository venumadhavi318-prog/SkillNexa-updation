import { n as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { A as BookOpen, C as ChevronRight, D as Briefcase, E as Building2, M as ArrowRight, O as Brain, S as CircleCheck, T as Calculator, _ as Crown, a as Sparkles, b as CodeXml, c as Play, d as Medal, f as LogOut, g as Database, h as GraduationCap, i as Target, j as Award, k as Bot, l as Mic, m as House, n as X, o as Send, p as Layers, r as Trophy, s as Search, t as Zap, u as Menu, v as Cpu, w as ChartColumn, x as Clock3, y as Cog } from "../_libs/lucide-react.mjs";
import { t as Slot } from "../_libs/@radix-ui/react-slot+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DPaAcXI2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var courses = [
	{
		id: "python",
		title: "Python Foundations",
		category: "Programming",
		level: "Beginner",
		lessons: 24,
		minutes: 180,
		icon: CodeXml,
		accent: "mint",
		tools: ["Python"],
		description: "Build a confident programming foundation through practical, guided exercises.",
		topics: [
			"Variables and input",
			"Conditions and loops",
			"Functions",
			"Lists and dictionaries",
			"Files and OOP"
		],
		example: `def grade(score):\n    return "Excellent" if score >= 75 else "Keep learning"\n\nprint(grade(88))`
	},
	{
		id: "dsa",
		title: "Data Structures & Algorithms",
		category: "Computer Science",
		level: "Intermediate",
		lessons: 32,
		minutes: 260,
		icon: Layers,
		accent: "coral",
		tools: [
			"C++",
			"Java",
			"Python"
		],
		description: "Master problem-solving patterns, complexity, arrays, trees, graphs and searching.",
		topics: [
			"Big-O analysis",
			"Arrays and linked lists",
			"Stacks and queues",
			"Trees and graphs",
			"Sorting and searching"
		],
		example: `function binarySearch(items, target) {\n  let left = 0, right = items.length - 1;\n  while (left <= right) { /* narrow the search */ }\n}`
	},
	{
		id: "dbms",
		title: "Database Management Systems",
		category: "Data",
		level: "Intermediate",
		lessons: 20,
		minutes: 210,
		icon: Database,
		accent: "blue",
		tools: ["SQL", "MySQL"],
		description: "Learn relational design, SQL, normalization, transactions and query thinking.",
		topics: [
			"Relational models",
			"SQL queries",
			"Keys and constraints",
			"Normalization",
			"Transactions and indexing"
		],
		example: `SELECT course, AVG(score) AS average\nFROM results\nGROUP BY course\nORDER BY average DESC;`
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
		tools: [
			"HTML",
			"CSS",
			"JavaScript"
		],
		description: "Create responsive interfaces with semantic HTML, CSS, JavaScript and APIs.",
		topics: [
			"Semantic HTML",
			"Responsive CSS",
			"JavaScript fundamentals",
			"DOM and events",
			"Fetch and async patterns"
		],
		example: `const response = await fetch('/api/courses');\nconst courses = await response.json();\nconsole.log(courses);`
	},
	{
		id: "java",
		title: "Java & OOP",
		category: "Programming",
		level: "Intermediate",
		lessons: 26,
		minutes: 230,
		icon: CodeXml,
		accent: "violet",
		tools: ["Java"],
		description: "Understand robust object-oriented development from classes to exception handling.",
		topics: [
			"Types and control flow",
			"Methods",
			"Classes and objects",
			"Inheritance",
			"Exceptions and collections"
		],
		example: `class Student {\n  String name;\n  Student(String name) { this.name = name; }\n}`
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
		description: "Find prerequisite gaps and recover weak concepts through targeted checkpoints.",
		topics: [
			"Diagnostic baseline",
			"Prerequisite map",
			"Mastery checks",
			"Targeted recovery",
			"Final reassessment"
		],
		example: `Mastery path\nSet theory → Relations → SQL joins\nArrays → Recursion → Trees`
	},
	{
		id: "data-analysis",
		title: "Data Analysis with Python",
		category: "Data Science",
		level: "Intermediate",
		lessons: 22,
		minutes: 220,
		icon: ChartColumn,
		accent: "blue",
		tools: [
			"Python",
			"Pandas",
			"SQL",
			"Power BI"
		],
		description: "Clean, explore and visualise real datasets to answer practical questions.",
		topics: [
			"NumPy arrays",
			"Pandas DataFrames",
			"Data cleaning",
			"Visualisation",
			"Dashboards"
		],
		example: `import pandas as pd\ndf = pd.read_csv("marks.csv")\nprint(df.groupby("branch")["score"].mean())`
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
		tools: [
			"Python",
			"scikit-learn",
			"Jupyter"
		],
		description: "Understand supervised and unsupervised learning and build your first models.",
		topics: [
			"Statistics refresher",
			"Regression",
			"Classification",
			"Clustering",
			"Model evaluation"
		],
		example: `from sklearn.linear_model import LinearRegression\nmodel = LinearRegression().fit(X_train, y_train)\nprint(model.score(X_test, y_test))`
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
		tools: [
			"Python",
			"TensorFlow",
			"PyTorch"
		],
		description: "Neural networks, computer vision and language models for AI-focused students.",
		topics: [
			"Neural network basics",
			"Training and loss",
			"CNNs for images",
			"Sequence models",
			"Deploying a model"
		],
		example: `import torch.nn as nn\nmodel = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 3))`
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
		tools: [
			"Embedded C",
			"Arduino",
			"Verilog"
		],
		description: "From logic gates to programming microcontrollers that sense and control hardware.",
		topics: [
			"Logic gates and K-maps",
			"Combinational circuits",
			"Flip-flops and counters",
			"Microcontroller basics",
			"Embedded C with sensors"
		],
		example: `void loop() {\n  int value = analogRead(A0);\n  digitalWrite(13, value > 512 ? HIGH : LOW);\n}`
	},
	{
		id: "signals",
		title: "Signals & Communication Systems",
		category: "Electronics",
		level: "Intermediate",
		lessons: 20,
		minutes: 210,
		icon: ChartColumn,
		accent: "coral",
		tools: ["MATLAB"],
		description: "Analyse signals, modulation and communication systems with simulations.",
		topics: [
			"Signal types",
			"Fourier transform",
			"Sampling",
			"AM and FM modulation",
			"Digital communication"
		],
		example: `t = 0:0.001:1;\nx = sin(2*pi*5*t);\nplot(t, x)`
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
		description: "Transformers, motors, generators and how power reaches homes and industry.",
		topics: [
			"Circuit laws",
			"Transformers",
			"DC and induction motors",
			"Generation and transmission",
			"Protection systems"
		],
		example: `Power  P = V × I × cos φ\nExample: 230 V × 5 A × 0.9 = 1035 W`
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
		description: "Program controllers that run conveyors, pumps and factory machines.",
		topics: [
			"Sensors and actuators",
			"Ladder logic",
			"Timers and counters",
			"SCADA basics",
			"Safety interlocks"
		],
		example: `|--[ Start ]--+--[/ Stop ]--( Motor )--|\n|--[ Motor ]--+`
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
		description: "Draft building plans and understand how structures carry loads.",
		topics: [
			"2D drafting",
			"Building plans",
			"Loads and supports",
			"Beam design",
			"Structural analysis tools"
		],
		example: `Bending moment (simply supported, UDL)\nM = w × L² / 8\n10 kN/m × (6 m)² / 8 = 45 kN·m`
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
		description: "Measure sites, estimate quantities and plan construction projects.",
		topics: [
			"Levelling and surveying",
			"Concrete technology",
			"Quantity estimation",
			"Project scheduling",
			"Site safety"
		],
		example: `Concrete volume = L × B × D\n4 m × 0.3 m × 0.45 m = 0.54 m³`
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
		tools: [
			"SolidWorks",
			"AutoCAD",
			"CNC"
		],
		description: "Model parts in 3D and prepare them for manufacturing.",
		topics: [
			"Sketching and constraints",
			"3D part modelling",
			"Assemblies",
			"Engineering drawings",
			"CNC basics"
		],
		example: `Sketch → Extrude → Fillet → Assembly → Drawing\nTolerance: Ø20 ±0.05 mm`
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
		description: "Energy, engines and the processes used to make real products.",
		topics: [
			"Laws of thermodynamics",
			"IC engines",
			"Heat transfer",
			"Casting and welding",
			"Machining"
		],
		example: `Efficiency η = 1 − T_cold / T_hot\n1 − 300 K / 600 K = 50%`
	},
	{
		id: "excel-analytics",
		title: "Business Analytics with Excel",
		category: "Business",
		level: "Beginner",
		lessons: 18,
		minutes: 170,
		icon: ChartColumn,
		accent: "mint",
		tools: ["Excel", "Power BI"],
		description: "Turn business data into reports, charts and decisions.",
		topics: [
			"Formulas and functions",
			"Pivot tables",
			"Charts",
			"Forecasting",
			"Dashboards"
		],
		example: `=SUMIFS(Sales[Amount], Sales[Region], "South")`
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
		description: "Core management, marketing and digital-marketing skills for business students.",
		topics: [
			"Principles of management",
			"Marketing mix (4Ps)",
			"Digital marketing",
			"Human resources",
			"Business communication"
		],
		example: `Marketing mix\nProduct · Price · Place · Promotion`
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
		description: "Bookkeeping, GST and financial statements with industry tools.",
		topics: [
			"Journal and ledger",
			"Trial balance",
			"Final accounts",
			"GST basics",
			"Tally vouchers"
		],
		example: `Assets = Liabilities + Capital\n₹5,00,000 = ₹2,00,000 + ₹3,00,000`
	}
];
/** Branches offered for each education level in the sign-up form. */
var educationBranches = {
	"B.Tech": [
		"CSE",
		"CSM",
		"Data Science",
		"ECE",
		"EEE",
		"Civil",
		"Mechanical"
	],
	Degree: [
		"BCA",
		"BBA",
		"B.Sc Computers",
		"B.Com"
	],
	Diploma: [
		"CSE",
		"ECE",
		"EEE",
		"Civil",
		"Mechanical"
	],
	"Self learner": ["General"]
};
var branchCourses = {
	CSE: [
		"python",
		"dsa",
		"dbms",
		"web",
		"java",
		"adaptive"
	],
	CSM: [
		"python",
		"ml",
		"deep-learning",
		"dsa",
		"dbms",
		"adaptive"
	],
	"Data Science": [
		"python",
		"data-analysis",
		"ml",
		"dbms",
		"dsa",
		"adaptive"
	],
	ECE: [
		"embedded",
		"signals",
		"python",
		"adaptive"
	],
	EEE: [
		"power",
		"plc",
		"embedded",
		"adaptive"
	],
	Civil: [
		"cad-civil",
		"construction",
		"excel-analytics"
	],
	Mechanical: [
		"cad-mech",
		"thermo",
		"python"
	],
	BCA: [
		"python",
		"java",
		"web",
		"dbms",
		"dsa",
		"adaptive"
	],
	BBA: [
		"excel-analytics",
		"management",
		"accounting"
	],
	"B.Sc Computers": [
		"python",
		"dbms",
		"web",
		"dsa",
		"adaptive"
	],
	"B.Com": [
		"accounting",
		"excel-analytics",
		"management"
	],
	General: [
		"python",
		"web",
		"dbms",
		"dsa",
		"data-analysis",
		"adaptive"
	]
};
/** Diploma students get the same branch subjects, with programming-heavy ones trimmed. */
var diplomaSkip = /* @__PURE__ */ new Set(["deep-learning", "ml"]);
function coursesFor(education, branch) {
	const ids = branchCourses[branch ?? ""] ?? branchCourses["General"];
	return (education === "Diploma" ? ids.filter((id) => !diplomaSkip.has(id)) : ids).map((id) => courses.find((c) => c.id === id)).filter((c) => Boolean(c));
}
/**
* Leaderboard order (same for every student, computed from stored data):
* 1. Higher total points first.
* 2. Tie: more diagnostics passed first.
* 3. Still tied: the student who joined earlier first.
* 4. Final fallback: student id, so the order is always stable.
* Only students with a score (points > 0) are ranked. One row per student.
*/
function rankStudents(rows) {
	const unique = /* @__PURE__ */ new Map();
	for (const row of rows) if (row.points > 0 && !unique.has(row.id)) unique.set(row.id, row);
	return [...unique.values()].sort((a, b) => b.points - a.points || b.quizzes_completed - a.quizzes_completed || a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id)).map((row, index) => ({
		...row,
		rank: index + 1
	}));
}
var questions = [
	{
		q: "Which data structure follows Last In, First Out?",
		o: [
			"Queue",
			"Stack",
			"Graph",
			"Heap"
		],
		a: 1
	},
	{
		q: "Which SQL clause groups rows with matching values?",
		o: [
			"ORDER BY",
			"WHERE",
			"GROUP BY",
			"JOIN"
		],
		a: 2
	},
	{
		q: "What is the time complexity of binary search?",
		o: [
			"O(1)",
			"O(log n)",
			"O(n)",
			"O(n²)"
		],
		a: 1
	},
	{
		q: "Which keyword defines a function in Python?",
		o: [
			"func",
			"define",
			"def",
			"function"
		],
		a: 2
	},
	{
		q: "Which HTML element is most appropriate for site navigation?",
		o: [
			"div",
			"nav",
			"span",
			"aside"
		],
		a: 1
	}
];
function initials(name) {
	return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}
function level(points) {
	return Math.floor(points / 300) + 1;
}
function SkillNex() {
	const [view, setView] = (0, import_react.useState)("home");
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [session, setSession] = (0, import_react.useState)(null);
	const [authOpen, setAuthOpen] = (0, import_react.useState)(false);
	const [authMode, setAuthMode] = (0, import_react.useState)("signup");
	const [authBusy, setAuthBusy] = (0, import_react.useState)(false);
	const [authMsg, setAuthMsg] = (0, import_react.useState)("");
	const [authForm, setAuthForm] = (0, import_react.useState)({
		name: "",
		email: "",
		password: "",
		education: "B.Tech",
		branch: "CSE"
	});
	const [profile, setProfile] = (0, import_react.useState)(null);
	const [leaders, setLeaders] = (0, import_react.useState)([]);
	const [activity, setActivity] = (0, import_react.useState)([]);
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [search, setSearch] = (0, import_react.useState)("");
	const [showAll, setShowAll] = (0, import_react.useState)(false);
	const [answers, setAnswers] = (0, import_react.useState)(questions.map(() => null));
	const [quizScore, setQuizScore] = (0, import_react.useState)(null);
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [input, setInput] = (0, import_react.useState)("");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const streamRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		streamRef.current?.scrollTo({
			top: streamRef.current.scrollHeight,
			behavior: "smooth"
		});
	}, [messages, searchQuery]);
	const ranking = (0, import_react.useMemo)(() => rankStudents(leaders), [leaders]);
	const myCourses = profile ? coursesFor(profile.education, profile.branch) : courses;
	const filteredCourses = (showAll || !profile ? courses : myCourses).filter((c) => `${c.title} ${c.category}`.toLowerCase().includes(search.toLowerCase()));
	function navigate(next) {
		setView(next);
		setMenu(false);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	}
	function requireStudent(next) {
		if (!session) {
			setAuthOpen(true);
			setAuthMsg("Create a demo session to explore this screen. Authentication will be connected when you add your database.");
			return;
		}
		navigate(next);
	}
	async function authSubmit() {
		setAuthBusy(true);
		setAuthMsg("");
		try {
			if (!authForm.email.trim() || !authForm.password.trim() || authMode === "signup" && !authForm.name.trim()) {
				setAuthMsg("Please complete the required fields.");
				return;
			}
			const displayName = authMode === "signup" ? authForm.name.trim() : authForm.email.split("@")[0];
			const nextProfile = {
				id: `local-${Date.now()}`,
				display_name: displayName,
				education: authForm.education,
				branch: authForm.branch,
				points: 0,
				study_minutes: 0,
				quizzes_completed: 0
			};
			setProfile(nextProfile);
			setSession({ user: {
				id: nextProfile.id,
				email: authForm.email
			} });
			setAuthOpen(false);
			navigate("learn");
			setAuthMsg("");
		} finally {
			setAuthBusy(false);
		}
	}
	function signOut() {
		setSession(null);
		setProfile(null);
		setActivity([]);
		setLeaders([]);
		navigate("home");
	}
	async function earn(activityType, key) {
		if (!session || !profile) return;
		const points = activityType === "quiz_pass" ? 75 : 10;
		setProfile({
			...profile,
			points: profile.points + points,
			quizzes_completed: profile.quizzes_completed + (activityType === "quiz_pass" ? 1 : 0)
		});
		setActivity((items) => [{
			id: key,
			activity: activityType,
			points,
			created_at: (/* @__PURE__ */ new Date()).toISOString()
		}, ...items]);
	}
	async function openCourse(course) {
		if (!session) {
			setAuthOpen(true);
			return;
		}
		setSelected(course);
		navigate("learn");
		await earn("lesson", `lesson-${course.id}-${Date.now()}`);
	}
	function sendQuestion(question) {
		const text = (question ?? input).trim();
		if (!text) return;
		setMessages((current) => [...current, {
			role: "user",
			text
		}]);
		setSearchQuery(text);
		setInput("");
	}
	function startVoice() {
		const speechWindow = window;
		const SpeechRecognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
		if (!SpeechRecognition) return;
		const recognition = new SpeechRecognition();
		recognition.onresult = (event) => setInput(event.results[0][0].transcript);
		recognition.start();
	}
	async function submitQuiz() {
		const score = questions.reduce((total, q, i) => total + (answers[i] === q.a ? 20 : 0), 0);
		setQuizScore(score);
		if (score >= 60) await earn("quiz_pass", `quiz-${Date.now()}-${score}`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "sn-app",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sn-header",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "sn-brand",
						onClick: () => navigate("home"),
						"aria-label": "SkillNex home",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sn-brand-mark",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["skill", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "nexa" })] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: menu ? "sn-main-nav is-open" : "sn-main-nav",
						children: [
							["home", "Home"],
							["learn", "Courses"],
							["ai", "Doubt Assistant"],
							["practice", "Practice"],
							["leaderboard", "Leaderboard"]
						].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: view === key ? "is-active" : "",
							onClick: () => key === "ai" || key === "practice" ? requireStudent(key) : navigate(key),
							children: label
						}, key))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sn-header-actions",
						children: [session ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "sn-avatar",
							onClick: () => navigate("profile"),
							children: initials(profile?.display_name || session.user.email || "S")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							onClick: signOut,
							title: "Sign out",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {})
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => {
								setAuthMode("signin");
								setAuthOpen(true);
							},
							children: "Sign in"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: () => {
								setAuthMode("signup");
								setAuthOpen(true);
							},
							children: ["Join free ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "sn-menu-button",
							variant: "ghost",
							size: "icon",
							onClick: () => setMenu(!menu),
							children: menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
						})]
					})
				]
			}),
			view === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "sn-hero",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/assets/skillnex-students-CIZhtbWD.jpg",
							alt: "Students collaborating around a laptop"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sn-hero-overlay" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sn-hero-content",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "sn-pill",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), " Adaptive IT learning"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
									"Build the skills that",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"shape ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "what’s next." })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Structured courses, adaptive diagnostics and a focused study workspace—one serious learning space for ambitious students." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sn-hero-actions",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "lg",
										onClick: () => session ? navigate("learn") : setAuthOpen(true),
										children: ["Start learning free ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "lg",
										variant: "outline",
										onClick: () => navigate("learn"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}), " Explore courses"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sn-hero-proof",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "24k+" }), " learners"] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "120+" }), " guided lessons"] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "4.9/5" }), " student rating"] })
									]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "sn-trust",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Everything you need to move from curious to capable" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, {}), " Adaptive diagnostics"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, {}), " Study assistant space"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {}), " Live rankings"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, {}), " Achievement paths"] })
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "sn-section sn-featured",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sn-section-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sn-kicker",
								children: "POPULAR LEARNING PATHS"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Learn with direction." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Practical courses built around the skills technology teams use every day." })
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: () => navigate("learn"),
							children: ["View all courses ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sn-course-grid",
						children: myCourses.slice(0, 3).map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseCard, {
							course,
							onOpen: () => openCourse(course)
						}, course.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "sn-adaptive-band",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sn-kicker",
							children: "MORE THAN A COURSE LIBRARY"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Know what to learn next." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "SkillNex combines structured lessons with diagnostic checkpoints. When a concept is weak, the learning workspace helps you identify topics to review before you move forward." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sn-checks",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {}), " Diagnose knowledge gaps"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {}), " Follow targeted recovery paths"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {}), " Prove mastery through practice"] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: () => requireStudent("practice"),
							children: ["Take a diagnostic ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sn-mastery",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sn-mastery-top",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mastery overview" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "74%" })]
							}),
							[
								["Programming fundamentals", 88],
								["Data structures", 72],
								["Database concepts", 64],
								["Web development", 79]
							].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sn-skill",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { width: `${value}%` } }) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [value, "%"] })
								]
							}, label)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sn-recovery",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Next recommendation" }), "Review SQL joins before attempting database normalization."] })]
							})
						]
					})]
				})
			] }),
			view === "learn" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "sn-shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "sn-page-head",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sn-kicker",
							children: "COURSE CATALOG"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Learn skills that compound." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Build your foundation, test your mastery and move forward with confidence." }),
						profile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sn-hero-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: showAll ? "outline" : "default",
								onClick: () => setShowAll(false),
								children: [
									"For ",
									profile.education,
									" · ",
									profile.branch
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: showAll ? "default" : "outline",
								onClick: () => setShowAll(true),
								children: "All courses"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "sn-search",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: search,
								onChange: (e) => setSearch(e.target.value),
								placeholder: "Search courses and topics"
							})]
						})
					]
				}), selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseReader, {
					course: selected,
					onBack: () => setSelected(null),
					onAsk: () => {
						navigate("ai");
						sendQuestion(`Teach me ${selected.title}, starting with ${selected.topics[0]}. Give me a simple example and one practice question.`);
					}
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sn-course-grid sn-all-courses",
					children: filteredCourses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseCard, {
						course,
						onOpen: () => openCourse(course)
					}, course.id))
				})]
			}),
			view === "ai" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "sn-shell sn-ai-layout",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "sn-ai-aside",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sn-kicker",
							children: "YOUR STUDY SEARCH"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Meet NEXA." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Search trusted learning resources, tutorials and explanations for your study topics." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sn-nexa-orb",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Online" })]
						}),
						[
							"Recursion explained with examples",
							"SQL joins tutorials",
							"DSA beginner study plan"
						].map((prompt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => void sendQuestion(prompt),
							children: [prompt, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})]
						}, prompt))
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "sn-chat",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sn-chat-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sn-avatar ai",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "NEXA" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Search integration not connected" })] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sn-chat-stream",
							ref: streamRef,
							children: [messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sn-message user",
								children: m.text
							}, i)), searchQuery ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sn-pse-empty",
								children: "Your question is shown above. Connect your preferred search or learning service here when you are ready."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sn-pse-empty",
								children: "Enter a study question or choose a suggested topic. This assistant panel is ready for your future integration."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sn-chat-input",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									onClick: startVoice,
									title: "Use voice input",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: input,
									onChange: (e) => setInput(e.target.value),
									onKeyDown: (e) => e.key === "Enter" && sendQuestion(),
									placeholder: "Enter a study question…"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									onClick: () => sendQuestion(),
									disabled: !input.trim(),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {})
								})
							]
						})
					]
				})]
			}),
			view === "practice" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "sn-shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "sn-page-head",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sn-kicker",
							children: "ADAPTIVE PRACTICE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Find the gap. Fix the gap." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A short diagnostic across programming, databases, algorithms and web fundamentals." })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sn-practice-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "sn-quiz",
						children: [questions.map((q, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sn-question-number",
							children: String(i + 1).padStart(2, "0")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: q.q }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sn-options",
							children: q.o.map((option, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: answers[i] === j ? "selected" : "",
								onClick: () => {
									const next = [...answers];
									next[i] = j;
									setAnswers(next);
								},
								children: option
							}, option))
						})] })] }, q.q)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "lg",
							onClick: () => void submitQuiz(),
							disabled: answers.some((a) => a === null),
							children: ["Submit diagnostic ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "sn-quiz-summary",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: quizScore === null ? "Your diagnostic" : `${quizScore}% mastery` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: quizScore === null ? "Answer all five questions to reveal your current mastery and earn leaderboard points." : quizScore >= 80 ? "Strong foundation. You’re ready for the next challenge." : quizScore >= 60 ? "Good progress. Search for resources to close the remaining gaps." : "Start with the recommended foundation courses, then try again." }),
							quizScore !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => navigate("ai"),
								children: "Find review resources"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sn-score-rule",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "+75 points" }), " for a passing result"] })]
							})
						]
					})]
				})]
			}),
			view === "leaderboard" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "sn-shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "sn-page-head sn-centered",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sn-kicker",
							children: "ACTIVE STUDENT LEADERBOARD"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Consistency gets noticed." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Points update as students complete lessons and pass diagnostics." })
					]
				}), session ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaderboard, {
					rows: ranking,
					currentId: session.user.id,
					myPoints: profile?.points ?? 0
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "sn-leaderboard",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sn-leader-cta",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Leaderboard will be available after a database is connected" }), "Student rankings need a database connection."] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => setAuthOpen(true),
								children: "Sign in"
							})
						]
					})
				})]
			}),
			view === "profile" && session && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "sn-shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "sn-profile-head",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "sn-profile-avatar",
								children: initials(profile?.display_name || "Student")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sn-kicker",
									children: "STUDENT PROFILE"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: profile?.display_name || "Your profile" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									profile?.education,
									" · ",
									profile?.branch
								] })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								onClick: signOut,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}), " Sign out"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sn-stat-grid",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								icon: Zap,
								value: `${profile?.points ?? 0}`,
								label: "Learning points"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								icon: Clock3,
								value: `${profile?.study_minutes ?? 0}m`,
								label: "Focused study"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								icon: Target,
								value: `${profile?.quizzes_completed ?? 0}`,
								label: "Diagnostics passed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								icon: Award,
								value: `Level ${level(profile?.points ?? 0)}`,
								label: "Current level"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "sn-activity",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sn-section-head",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sn-kicker",
								children: "RECENT ACTIVITY"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Your learning momentum" })] })
						}), activity.length ? activity.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sn-activity-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sn-activity-icon",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: item.activity.replace("_", " ") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: new Date(item.created_at).toLocaleDateString() })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
									"+",
									item.points,
									" pts"
								] })
							]
						}, item.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sn-empty",
							children: "Open a course or complete a diagnostic to start your activity feed."
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "sn-mobile-nav",
				children: [
					[
						"home",
						House,
						"Home"
					],
					[
						"learn",
						BookOpen,
						"Learn"
					],
					[
						"ai",
						Bot,
						"NEXA"
					],
					[
						"practice",
						Target,
						"Practice"
					],
					[
						"leaderboard",
						Trophy,
						"Rank"
					]
				].map(([key, Icon, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: view === key ? "active" : "",
					onClick: () => key === "ai" || key === "practice" ? requireStudent(key) : navigate(key),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
				}, key))
			}),
			authOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sn-modal-backdrop",
				onMouseDown: (e) => e.target === e.currentTarget && setAuthOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "sn-auth-modal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "sn-modal-close",
							variant: "ghost",
							size: "icon",
							onClick: () => setAuthOpen(false),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sn-brand-mark",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: authMode === "signup" ? "Start your learning journey" : "Welcome back" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: authMode === "signup" ? "Create a temporary demo profile to explore SkillNexa. Your details are not saved." : "Create a temporary demo session. Authentication is not connected yet." }),
						authMode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							placeholder: "Full name",
							value: authForm.name,
							onChange: (e) => setAuthForm({
								...authForm,
								name: e.target.value
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "email",
							placeholder: "Email address",
							value: authForm.email,
							onChange: (e) => setAuthForm({
								...authForm,
								email: e.target.value
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "password",
							placeholder: "Password (minimum 6 characters)",
							value: authForm.password,
							onChange: (e) => setAuthForm({
								...authForm,
								password: e.target.value
							})
						}),
						authMode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sn-auth-selects",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: authForm.education,
								onChange: (e) => setAuthForm({
									...authForm,
									education: e.target.value,
									branch: educationBranches[e.target.value]?.[0] ?? "General"
								}),
								children: Object.keys(educationBranches).map((ed) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: ed }, ed))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: authForm.branch,
								onChange: (e) => setAuthForm({
									...authForm,
									branch: e.target.value
								}),
								children: (educationBranches[authForm.education] ?? ["General"]).map((br) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: br }, br))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "lg",
							onClick: () => void authSubmit(),
							disabled: authBusy || !authForm.email || !authForm.password || authMode === "signup" && !authForm.name,
							children: authBusy ? "Please wait…" : authMode === "signup" ? "Create free account" : "Sign in"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sn-auth-message",
							children: "Demo only: this profile exists in this browser session and is not stored in a database."
						}),
						authMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "sn-auth-message",
							children: authMsg
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "sn-auth-switch",
							onClick: () => {
								setAuthMode(authMode === "signup" ? "signin" : "signup");
								setAuthMsg("");
							},
							children: authMode === "signup" ? "Already have an account? Sign in" : "New to SkillNex? Create an account"
						})
					]
				})
			})
		]
	});
}
function CourseCard({ course, onOpen }) {
	const Icon = course.icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "sn-course-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `sn-course-art ${course.accent}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: course.category })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sn-course-body",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sn-course-meta",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: course.level }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, {}),
						" ",
						course.minutes,
						" min"
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: course.title }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: course.description }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sn-course-footer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {}),
						" ",
						course.lessons,
						" lessons"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						onClick: onOpen,
						title: `Open ${course.title}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
					})]
				})
			]
		})]
	});
}
function CourseReader({ course, onBack, onAsk }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "sn-reader",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "sn-back",
			onClick: onBack,
			children: "← All courses"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sn-reader-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sn-kicker",
					children: "LEARNING PATH"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: course.title }),
				course.topics.map((topic, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: i === 0 ? "active" : "",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: i + 1 }), topic]
				}, topic))
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "sn-pill",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {}),
						" Lesson 1 of ",
						course.lessons
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: course.topics[0] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "sn-reader-lead",
					children: "Build a clear mental model first, then reinforce it through a practical example and a short challenge."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Core idea" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [course.description, " This lesson connects the concept to the wider learning path, so you understand both how it works and why it matters."] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: course.example }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sn-reader-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: onAsk,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, {}), " Ask NEXA about this"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						children: ["Mark complete ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {})]
					})]
				})
			] })]
		})]
	});
}
function Leaderboard({ rows, currentId, myPoints }) {
	const me = rows.find((r) => r.id === currentId);
	const podium = [
		rows[1],
		rows[0],
		rows[2]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "sn-leaderboard",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sn-leader-cta",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: me ? `Your rank: #${me.rank} of ${rows.length}` : "You're not ranked yet" }), me ? `${me.points.toLocaleString()} points` : `${myPoints} points — open a course or pass a diagnostic to join the ranking.`] })]
		}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "sn-empty",
			children: "No students have scored yet. Be the first!"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sn-podium",
				children: podium.map((student, i) => student && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `sn-podium-place place-${i}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sn-podium-avatar",
							children: [i === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, {}), initials(student.display_name)]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [student.display_name, student.id === currentId ? " (You)" : ""] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: student.branch }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [student.points.toLocaleString(), " pts"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sn-podium-block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Medal, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: student.rank })]
						})
					]
				}, student.id))
			}),
			rows.length > 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sn-rank-table",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sn-rank-head",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rank" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Student" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Study" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Quizzes" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Points" })
					]
				}), rows.slice(3).map((student) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: student.id === currentId ? "sn-rank-row current" : "sn-rank-row",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: ["#", student.rank] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sn-rank-person",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: initials(student.display_name) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [student.display_name, student.id === currentId ? " (You)" : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
								student.education,
								" · ",
								student.branch
							] })] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [student.study_minutes, "m"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: student.quizzes_completed }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: student.points.toLocaleString() })
					]
				}, student.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "sn-empty",
				children: "Ties are ordered by diagnostics passed, then by who joined first."
			})
		] })]
	});
}
function Stat({ icon: Icon, value, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "sn-stat",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: value }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: label })] })]
	});
}
//#endregion
export { SkillNex as component };
