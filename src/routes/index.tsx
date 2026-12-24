import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Crown,
  GraduationCap,
  Headphones,
  Home,
  LogOut,
  Medal,
  Menu,
  Mic,
  Play,
  Search,
  Send,
  Sparkles,
  Target,
  Trophy,
  UserRound,
  X,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import studentsImage from "@/assets/skillnex-students.jpg";
import {
  courses,
  coursesFor,
  educationBranches,
  type Course,
} from "@/lib/catalog";
import { rankStudents } from "@/lib/ranking";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SkillNexa — Student Learning Platform" },
      {
        name: "description",
        content:
          "Learn programming, data structures, databases and web development with adaptive study paths, study tools, practical quizzes and a live student leaderboard.",
      },
      {
        property: "og:title",
        content: "SkillNexa — Student Learning Platform",
      },
      {
        property: "og:description",
        content:
          "A complete IT learning platform with structured courses, adaptive practice, study tools and student rankings.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SkillNex,
});

type Profile = {
  id: string;
  display_name: string;
  education: string;
  branch: string;
  points: number;
  study_minutes: number;
  quizzes_completed: number;
};
type RankProfile = Profile & { created_at: string; updated_at: string };
type LocalSession = { user: { id: string; email: string } };
type View = "home" | "learn" | "ai" | "practice" | "leaderboard" | "profile";
type SpeechRecognitionResultEvent = {
  results: ArrayLike<{ 0: { transcript: string } }>;
};
type SpeechRecognitionInstance = {
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  start: () => void;
};
type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;
const questions = [
  {
    q: "Which data structure follows Last In, First Out?",
    o: ["Queue", "Stack", "Graph", "Heap"],
    a: 1,
  },
  {
    q: "Which SQL clause groups rows with matching values?",
    o: ["ORDER BY", "WHERE", "GROUP BY", "JOIN"],
    a: 2,
  },
  {
    q: "What is the time complexity of binary search?",
    o: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    a: 1,
  },
  {
    q: "Which keyword defines a function in Python?",
    o: ["func", "define", "def", "function"],
    a: 2,
  },
  {
    q: "Which HTML element is most appropriate for site navigation?",
    o: ["div", "nav", "span", "aside"],
    a: 1,
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
function level(points: number) {
  return Math.floor(points / 300) + 1;
}

function SkillNex() {
  const [view, setView] = useState<View>("home");
  const [menu, setMenu] = useState(false);
  const [session, setSession] = useState<LocalSession | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signup");
  const [authBusy, setAuthBusy] = useState(false);
  const [authMsg, setAuthMsg] = useState("");
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
    education: "B.Tech",
    branch: "CSE",
  });
  const [profile, setProfile] = useState<Profile | null>(null);
  const [leaders, setLeaders] = useState<RankProfile[]>([]);
  const [activity, setActivity] = useState<
    Array<{ id: string; activity: string; points: number; created_at: string }>
  >([]);
  const [selected, setSelected] = useState<Course | null>(null);
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(
    questions.map(() => null),
  );
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [messages, setMessages] = useState<{ role: "user"; text: string }[]>(
    [],
  );
  const [input, setInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const streamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    streamRef.current?.scrollTo({
      top: streamRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, searchQuery]);

  const ranking = useMemo(() => rankStudents(leaders), [leaders]);
  const myCourses = profile
    ? coursesFor(profile.education, profile.branch)
    : courses;
  const filteredCourses = (showAll || !profile ? courses : myCourses).filter(
    (c) =>
      `${c.title} ${c.category}`.toLowerCase().includes(search.toLowerCase()),
  );

  function navigate(next: View) {
    setView(next);
    setMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function requireStudent(next: View) {
    if (!session) {
      setAuthOpen(true);
      setAuthMsg(
        "Create a demo session to explore this screen. Authentication will be connected when you add your database.",
      );
      return;
    }
    navigate(next);
  }
  async function authSubmit() {
    setAuthBusy(true);
    setAuthMsg("");
    try {
      if (
        !authForm.email.trim() ||
        !authForm.password.trim() ||
        (authMode === "signup" && !authForm.name.trim())
      ) {
        setAuthMsg("Please complete the required fields.");
        return;
      }
      const displayName =
        authMode === "signup"
          ? authForm.name.trim()
          : authForm.email.split("@")[0];
      const nextProfile: Profile = {
        id: `local-${Date.now()}`,
        display_name: displayName,
        education: authForm.education,
        branch: authForm.branch,
        points: 0,
        study_minutes: 0,
        quizzes_completed: 0,
      };
      setProfile(nextProfile);
      setSession({ user: { id: nextProfile.id, email: authForm.email } });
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
  async function earn(
    activityType: "lesson" | "ai_help" | "quiz_pass" | "daily_study",
    key: string,
  ) {
    if (!session || !profile) return;
    const points = activityType === "quiz_pass" ? 75 : 10;
    setProfile({
      ...profile,
      points: profile.points + points,
      quizzes_completed:
        profile.quizzes_completed + (activityType === "quiz_pass" ? 1 : 0),
    });
    setActivity((items) => [
      {
        id: key,
        activity: activityType,
        points,
        created_at: new Date().toISOString(),
      },
      ...items,
    ]);
  }
  async function openCourse(course: Course) {
    if (!session) {
      setAuthOpen(true);
      return;
    }
    setSelected(course);
    navigate("learn");
    await earn("lesson", `lesson-${course.id}-${Date.now()}`);
  }
  function sendQuestion(question?: string) {
    const text = (question ?? input).trim();
    if (!text) return;
    setMessages((current) => [...current, { role: "user", text }]);
    setSearchQuery(text);
    setInput("");
  }
  function startVoice() {
    const speechWindow = window as unknown as {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const SpeechRecognition =
      speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.onresult = (event) => setInput(event.results[0][0].transcript);
    recognition.start();
  }
  async function submitQuiz() {
    const score = questions.reduce(
      (total, q, i) => total + (answers[i] === q.a ? 20 : 0),
      0,
    );
    setQuizScore(score);
    if (score >= 60) await earn("quiz_pass", `quiz-${Date.now()}-${score}`);
  }

  return (
    <div className="sn-app">
      <header className="sn-header">
        <button
          className="sn-brand"
          onClick={() => navigate("home")}
          aria-label="SkillNex home"
        >
          <span className="sn-brand-mark">
            <GraduationCap />
          </span>
          <span>
            skill<b>nexa</b>
          </span>
        </button>
        <nav className={menu ? "sn-main-nav is-open" : "sn-main-nav"}>
          {(
            [
              ["home", "Home"],
              ["learn", "Courses"],
              ["ai", "Doubt Assistant"],
              ["practice", "Practice"],
              ["leaderboard", "Leaderboard"],
            ] as [View, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              className={view === key ? "is-active" : ""}
              onClick={() =>
                key === "ai" || key === "practice"
                  ? requireStudent(key)
                  : navigate(key)
              }
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="sn-header-actions">
          {session ? (
            <>
              <button className="sn-avatar" onClick={() => navigate("profile")}>
                {initials(profile?.display_name || session.user.email || "S")}
              </button>
              <Button
                variant="ghost"
                size="icon"
                onClick={signOut}
                title="Sign out"
              >
                <LogOut />
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                onClick={() => {
                  setAuthMode("signin");
                  setAuthOpen(true);
                }}
              >
                Sign in
              </Button>
              <Button
                onClick={() => {
                  setAuthMode("signup");
                  setAuthOpen(true);
                }}
              >
                Join free <ArrowRight />
              </Button>
            </>
          )}
          <Button
            className="sn-menu-button"
            variant="ghost"
            size="icon"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </Button>
        </div>
      </header>

      {view === "home" && (
        <main>
          <section className="sn-hero">
            <img
              src={studentsImage}
              alt="Students collaborating around a laptop"
            />
            <div className="sn-hero-overlay" />
            <div className="sn-hero-content">
              <span className="sn-pill">
                <Sparkles /> Adaptive IT learning
              </span>
              <h1>
                Build the skills that
                <br />
                shape <em>what’s next.</em>
              </h1>
              <p>
                Structured courses, adaptive diagnostics and a focused study
                workspace—one serious learning space for ambitious students.
              </p>
              <div className="sn-hero-actions">
                <Button
                  size="lg"
                  onClick={() =>
                    session ? navigate("learn") : setAuthOpen(true)
                  }
                >
                  Start learning free <ArrowRight />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("learn")}
                >
                  <Play /> Explore courses
                </Button>
              </div>
              <div className="sn-hero-proof">
                <span>
                  <b>24k+</b> learners
                </span>
                <span>
                  <b>120+</b> guided lessons
                </span>
                <span>
                  <b>4.9/5</b> student rating
                </span>
              </div>
            </div>
          </section>
          <section className="sn-trust">
            <p>Everything you need to move from curious to capable</p>
            <div>
              <span>
                <Target /> Adaptive diagnostics
              </span>
              <span>
                <Bot /> Study assistant space
              </span>
              <span>
                <Trophy /> Live rankings
              </span>
              <span>
                <Award /> Achievement paths
              </span>
            </div>
          </section>
          <section className="sn-section sn-featured">
            <div className="sn-section-head">
              <div>
                <span className="sn-kicker">POPULAR LEARNING PATHS</span>
                <h2>Learn with direction.</h2>
                <p>
                  Practical courses built around the skills technology teams use
                  every day.
                </p>
              </div>
              <Button variant="outline" onClick={() => navigate("learn")}>
                View all courses <ChevronRight />
              </Button>
            </div>
            <div className="sn-course-grid">
              {myCourses.slice(0, 3).map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onOpen={() => openCourse(course)}
                />
              ))}
            </div>
          </section>
          <section className="sn-adaptive-band">
            <div>
              <span className="sn-kicker">MORE THAN A COURSE LIBRARY</span>
              <h2>Know what to learn next.</h2>
              <p>
                SkillNex combines structured lessons with diagnostic
                checkpoints. When a concept is weak, the learning workspace
                helps you identify topics to review before you move forward.
              </p>
              <div className="sn-checks">
                <span>
                  <CheckCircle2 /> Diagnose knowledge gaps
                </span>
                <span>
                  <CheckCircle2 /> Follow targeted recovery paths
                </span>
                <span>
                  <CheckCircle2 /> Prove mastery through practice
                </span>
              </div>
              <Button onClick={() => requireStudent("practice")}>
                Take a diagnostic <ArrowRight />
              </Button>
            </div>
            <div className="sn-mastery">
              <div className="sn-mastery-top">
                <span>Mastery overview</span>
                <b>74%</b>
              </div>
              {[
                ["Programming fundamentals", 88],
                ["Data structures", 72],
                ["Database concepts", 64],
                ["Web development", 79],
              ].map(([label, value]) => (
                <div className="sn-skill" key={label as string}>
                  <span>{label}</span>
                  <div>
                    <i style={{ width: `${value}%` }} />
                  </div>
                  <b>{value}%</b>
                </div>
              ))}
              <div className="sn-recovery">
                <Sparkles />
                <span>
                  <b>Next recommendation</b>Review SQL joins before attempting
                  database normalization.
                </span>
              </div>
            </div>
          </section>
        </main>
      )}

      {view === "learn" && (
        <main className="sn-shell">
          <section className="sn-page-head">
            <span className="sn-kicker">COURSE CATALOG</span>
            <h1>Learn skills that compound.</h1>
            <p>
              Build your foundation, test your mastery and move forward with
              confidence.
            </p>
            {profile && (
              <div className="sn-hero-actions">
                <Button
                  variant={showAll ? "outline" : "default"}
                  onClick={() => setShowAll(false)}
                >
                  For {profile.education} · {profile.branch}
                </Button>
                <Button
                  variant={showAll ? "default" : "outline"}
                  onClick={() => setShowAll(true)}
                >
                  All courses
                </Button>
              </div>
            )}
            <label className="sn-search">
              <Search />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses and topics"
              />
            </label>
          </section>
          {selected ? (
            <CourseReader
              course={selected}
              onBack={() => setSelected(null)}
              onAsk={() => {
                navigate("ai");
                void sendQuestion(
                  `Teach me ${selected.title}, starting with ${selected.topics[0]}. Give me a simple example and one practice question.`,
                );
              }}
            />
          ) : (
            <div className="sn-course-grid sn-all-courses">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onOpen={() => openCourse(course)}
                />
              ))}
            </div>
          )}
        </main>
      )}

      {view === "ai" && (
        <main className="sn-shell sn-ai-layout">
          <aside className="sn-ai-aside">
            <span className="sn-kicker">YOUR STUDY SEARCH</span>
            <h1>Meet NEXA.</h1>
            <p>
              Search trusted learning resources, tutorials and explanations for
              your study topics.
            </p>
            <div className="sn-nexa-orb">
              <Bot />
              <span>Online</span>
            </div>
            {[
              "Recursion explained with examples",
              "SQL joins tutorials",
              "DSA beginner study plan",
            ].map((prompt) => (
              <button key={prompt} onClick={() => void sendQuestion(prompt)}>
                {prompt}
                <ChevronRight />
              </button>
            ))}
          </aside>
          <section className="sn-chat">
            <div className="sn-chat-head">
              <div className="sn-avatar ai">
                <Sparkles />
              </div>
              <div>
                <b>NEXA</b>
                <span>Search integration not connected</span>
              </div>
            </div>
            <div className="sn-chat-stream" ref={streamRef}>
              {messages.map((m, i) => (
                <div key={i} className="sn-message user">
                  {m.text}
                </div>
              ))}
              {searchQuery ? (
                <div className="sn-pse-empty">
                  Your question is shown above. Connect your preferred search or
                  learning service here when you are ready.
                </div>
              ) : (
                <div className="sn-pse-empty">
                  Enter a study question or choose a suggested topic. This
                  assistant panel is ready for your future integration.
                </div>
              )}
            </div>
            <div className="sn-chat-input">
              <Button
                variant="ghost"
                size="icon"
                onClick={startVoice}
                title="Use voice input"
              >
                <Mic />
              </Button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendQuestion()}
                placeholder="Enter a study question…"
              />
              <Button
                size="icon"
                onClick={() => sendQuestion()}
                disabled={!input.trim()}
              >
                <Send />
              </Button>
            </div>
          </section>
        </main>
      )}

      {view === "practice" && (
        <main className="sn-shell">
          <section className="sn-page-head">
            <span className="sn-kicker">ADAPTIVE PRACTICE</span>
            <h1>Find the gap. Fix the gap.</h1>
            <p>
              A short diagnostic across programming, databases, algorithms and
              web fundamentals.
            </p>
          </section>
          <div className="sn-practice-layout">
            <section className="sn-quiz">
              {questions.map((q, i) => (
                <article key={q.q}>
                  <div className="sn-question-number">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3>{q.q}</h3>
                    <div className="sn-options">
                      {q.o.map((option, j) => (
                        <button
                          key={option}
                          className={answers[i] === j ? "selected" : ""}
                          onClick={() => {
                            const next = [...answers];
                            next[i] = j;
                            setAnswers(next);
                          }}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
              <Button
                size="lg"
                onClick={() => void submitQuiz()}
                disabled={answers.some((a) => a === null)}
              >
                Submit diagnostic <Zap />
              </Button>
            </section>
            <aside className="sn-quiz-summary">
              <Target />
              <h2>
                {quizScore === null
                  ? "Your diagnostic"
                  : `${quizScore}% mastery`}
              </h2>
              <p>
                {quizScore === null
                  ? "Answer all five questions to reveal your current mastery and earn leaderboard points."
                  : quizScore >= 80
                    ? "Strong foundation. You’re ready for the next challenge."
                    : quizScore >= 60
                      ? "Good progress. Search for resources to close the remaining gaps."
                      : "Start with the recommended foundation courses, then try again."}
              </p>
              {quizScore !== null && (
                <Button onClick={() => navigate("ai")}>
                  Find review resources
                </Button>
              )}
              <div className="sn-score-rule">
                <Trophy />
                <span>
                  <b>+75 points</b> for a passing result
                </span>
              </div>
            </aside>
          </div>
        </main>
      )}

      {view === "leaderboard" && (
        <main className="sn-shell">
          <section className="sn-page-head sn-centered">
            <span className="sn-kicker">ACTIVE STUDENT LEADERBOARD</span>
            <h1>Consistency gets noticed.</h1>
            <p>
              Points update as students complete lessons and pass diagnostics.
            </p>
          </section>
          {session ? (
            <Leaderboard
              rows={ranking}
              currentId={session.user.id}
              myPoints={profile?.points ?? 0}
            />
          ) : (
            <section className="sn-leaderboard">
              <div className="sn-leader-cta">
                <Trophy />
                <span>
                  <b>
                    Leaderboard will be available after a database is connected
                  </b>
                  Student rankings need a database connection.
                </span>
                <Button onClick={() => setAuthOpen(true)}>Sign in</Button>
              </div>
            </section>
          )}
        </main>
      )}

      {view === "profile" && session && (
        <main className="sn-shell">
          <section className="sn-profile-head">
            <div className="sn-profile-avatar">
              {initials(profile?.display_name || "Student")}
            </div>
            <div>
              <span className="sn-kicker">STUDENT PROFILE</span>
              <h1>{profile?.display_name || "Your profile"}</h1>
              <p>
                {profile?.education} · {profile?.branch}
              </p>
            </div>
            <Button variant="outline" onClick={signOut}>
              <LogOut /> Sign out
            </Button>
          </section>
          <div className="sn-stat-grid">
            <Stat
              icon={Zap}
              value={`${profile?.points ?? 0}`}
              label="Learning points"
            />
            <Stat
              icon={Clock3}
              value={`${profile?.study_minutes ?? 0}m`}
              label="Focused study"
            />
            <Stat
              icon={Target}
              value={`${profile?.quizzes_completed ?? 0}`}
              label="Diagnostics passed"
            />
            <Stat
              icon={Award}
              value={`Level ${level(profile?.points ?? 0)}`}
              label="Current level"
            />
          </div>
          <section className="sn-activity">
            <div className="sn-section-head">
              <div>
                <span className="sn-kicker">RECENT ACTIVITY</span>
                <h2>Your learning momentum</h2>
              </div>
            </div>
            {activity.length ? (
              activity.map((item) => (
                <div className="sn-activity-row" key={item.id}>
                  <span className="sn-activity-icon">
                    <Zap />
                  </span>
                  <div>
                    <b>{item.activity.replace("_", " ")}</b>
                    <span>
                      {new Date(item.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <strong>+{item.points} pts</strong>
                </div>
              ))
            ) : (
              <div className="sn-empty">
                Open a course or complete a diagnostic to start your activity
                feed.
              </div>
            )}
          </section>
        </main>
      )}

      <nav className="sn-mobile-nav">
        {(
          [
            ["home", Home, "Home"],
            ["learn", BookOpen, "Learn"],
            ["ai", Bot, "NEXA"],
            ["practice", Target, "Practice"],
            ["leaderboard", Trophy, "Rank"],
          ] as [View, typeof Home, string][]
        ).map(([key, Icon, label]) => (
          <button
            key={key}
            className={view === key ? "active" : ""}
            onClick={() =>
              key === "ai" || key === "practice"
                ? requireStudent(key)
                : navigate(key)
            }
          >
            <Icon />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {authOpen && (
        <div
          className="sn-modal-backdrop"
          onMouseDown={(e) =>
            e.target === e.currentTarget && setAuthOpen(false)
          }
        >
          <section className="sn-auth-modal">
            <Button
              className="sn-modal-close"
              variant="ghost"
              size="icon"
              onClick={() => setAuthOpen(false)}
            >
              <X />
            </Button>
            <span className="sn-brand-mark">
              <GraduationCap />
            </span>
            <h2>
              {authMode === "signup"
                ? "Start your learning journey"
                : "Welcome back"}
            </h2>
            <p>
              {authMode === "signup"
                ? "Create a temporary demo profile to explore SkillNexa. Your details are not saved."
                : "Create a temporary demo session. Authentication is not connected yet."}
            </p>
            {authMode === "signup" && (
              <input
                placeholder="Full name"
                value={authForm.name}
                onChange={(e) =>
                  setAuthForm({ ...authForm, name: e.target.value })
                }
              />
            )}
            <input
              type="email"
              placeholder="Email address"
              value={authForm.email}
              onChange={(e) =>
                setAuthForm({ ...authForm, email: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Password (minimum 6 characters)"
              value={authForm.password}
              onChange={(e) =>
                setAuthForm({ ...authForm, password: e.target.value })
              }
            />
            {authMode === "signup" && (
              <div className="sn-auth-selects">
                <select
                  value={authForm.education}
                  onChange={(e) =>
                    setAuthForm({
                      ...authForm,
                      education: e.target.value,
                      branch:
                        educationBranches[e.target.value]?.[0] ?? "General",
                    })
                  }
                >
                  {Object.keys(educationBranches).map((ed) => (
                    <option key={ed}>{ed}</option>
                  ))}
                </select>
                <select
                  value={authForm.branch}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, branch: e.target.value })
                  }
                >
                  {(educationBranches[authForm.education] ?? ["General"]).map(
                    (br) => (
                      <option key={br}>{br}</option>
                    ),
                  )}
                </select>
              </div>
            )}
            <Button
              size="lg"
              onClick={() => void authSubmit()}
              disabled={
                authBusy ||
                !authForm.email ||
                !authForm.password ||
                (authMode === "signup" && !authForm.name)
              }
            >
              {authBusy
                ? "Please wait…"
                : authMode === "signup"
                  ? "Create free account"
                  : "Sign in"}
            </Button>
            <div className="sn-auth-message">
              Demo only: this profile exists in this browser session and is not
              stored in a database.
            </div>
            {authMsg && <div className="sn-auth-message">{authMsg}</div>}
            <button
              className="sn-auth-switch"
              onClick={() => {
                setAuthMode(authMode === "signup" ? "signin" : "signup");
                setAuthMsg("");
              }}
            >
              {authMode === "signup"
                ? "Already have an account? Sign in"
                : "New to SkillNex? Create an account"}
            </button>
          </section>
        </div>
      )}
    </div>
  );
}

function CourseCard({
  course,
  onOpen,
}: {
  course: Course;
  onOpen: () => void;
}) {
  const Icon = course.icon;
  return (
    <article className="sn-course-card">
      <div className={`sn-course-art ${course.accent}`}>
        <Icon />
        <span>{course.category}</span>
      </div>
      <div className="sn-course-body">
        <div className="sn-course-meta">
          <span>{course.level}</span>
          <span>
            <Clock3 /> {course.minutes} min
          </span>
        </div>
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <div className="sn-course-footer">
          <span>
            <BookOpen /> {course.lessons} lessons
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpen}
            title={`Open ${course.title}`}
          >
            <ArrowRight />
          </Button>
        </div>
      </div>
    </article>
  );
}
function CourseReader({
  course,
  onBack,
  onAsk,
}: {
  course: Course;
  onBack: () => void;
  onAsk: () => void;
}) {
  return (
    <section className="sn-reader">
      <button className="sn-back" onClick={onBack}>
        ← All courses
      </button>
      <div className="sn-reader-grid">
        <aside>
          <span className="sn-kicker">LEARNING PATH</span>
          <h2>{course.title}</h2>
          {course.topics.map((topic, i) => (
            <div className={i === 0 ? "active" : ""} key={topic}>
              <span>{i + 1}</span>
              {topic}
            </div>
          ))}
        </aside>
        <article>
          <span className="sn-pill">
            <BookOpen /> Lesson 1 of {course.lessons}
          </span>
          <h1>{course.topics[0]}</h1>
          <p className="sn-reader-lead">
            Build a clear mental model first, then reinforce it through a
            practical example and a short challenge.
          </p>
          <h3>Core idea</h3>
          <p>
            {course.description} This lesson connects the concept to the wider
            learning path, so you understand both how it works and why it
            matters.
          </p>
          <pre>{course.example}</pre>
          <div className="sn-reader-actions">
            <Button onClick={onAsk}>
              <Bot /> Ask NEXA about this
            </Button>
            <Button variant="outline">
              Mark complete <CheckCircle2 />
            </Button>
          </div>
        </article>
      </div>
    </section>
  );
}
function Leaderboard({
  rows,
  currentId,
  myPoints,
}: {
  rows: Array<RankProfile & { rank: number }>;
  currentId: string;
  myPoints: number;
}) {
  const me = rows.find((r) => r.id === currentId);
  const podium = [rows[1], rows[0], rows[2]];
  return (
    <section className="sn-leaderboard">
      <div className="sn-leader-cta">
        <Trophy />
        <span>
          <b>
            {me
              ? `Your rank: #${me.rank} of ${rows.length}`
              : "You're not ranked yet"}
          </b>
          {me
            ? `${me.points.toLocaleString()} points`
            : `${myPoints} points — open a course or pass a diagnostic to join the ranking.`}
        </span>
      </div>
      {rows.length === 0 ? (
        <div className="sn-empty">
          No students have scored yet. Be the first!
        </div>
      ) : (
        <>
          <div className="sn-podium">
            {podium.map(
              (student, i) =>
                student && (
                  <div
                    key={student.id}
                    className={`sn-podium-place place-${i}`}
                  >
                    <div className="sn-podium-avatar">
                      {i === 1 && <Crown />}
                      {initials(student.display_name)}
                    </div>
                    <h3>
                      {student.display_name}
                      {student.id === currentId ? " (You)" : ""}
                    </h3>
                    <p>{student.branch}</p>
                    <b>{student.points.toLocaleString()} pts</b>
                    <div className="sn-podium-block">
                      <Medal />
                      <span>{student.rank}</span>
                    </div>
                  </div>
                ),
            )}
          </div>
          {rows.length > 3 && (
            <div className="sn-rank-table">
              <div className="sn-rank-head">
                <span>Rank</span>
                <span>Student</span>
                <span>Study</span>
                <span>Quizzes</span>
                <span>Points</span>
              </div>
              {rows.slice(3).map((student) => (
                <div
                  className={
                    student.id === currentId
                      ? "sn-rank-row current"
                      : "sn-rank-row"
                  }
                  key={student.id}
                >
                  <b>#{student.rank}</b>
                  <div className="sn-rank-person">
                    <span>{initials(student.display_name)}</span>
                    <div>
                      <strong>
                        {student.display_name}
                        {student.id === currentId ? " (You)" : ""}
                      </strong>
                      <small>
                        {student.education} · {student.branch}
                      </small>
                    </div>
                  </div>
                  <span>{student.study_minutes}m</span>
                  <span>{student.quizzes_completed}</span>
                  <strong>{student.points.toLocaleString()}</strong>
                </div>
              ))}
            </div>
          )}
          <p className="sn-empty">
            Ties are ordered by diagnostics passed, then by who joined first.
          </p>
        </>
      )}
    </section>
  );
}
function Stat({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof Zap;
  value: string;
  label: string;
}) {
  return (
    <div className="sn-stat">
      <span>
        <Icon />
      </span>
      <div>
        <b>{value}</b>
        <p>{label}</p>
      </div>
    </div>
  );
}
