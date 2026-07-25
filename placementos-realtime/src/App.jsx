import { useEffect, useMemo, useState } from 'react';
import './App.css';
import {
  CSE_CORE_SUBJECTS,
  CSE_QUESTIONS,
  DAY_COUNT,
  DAY_PLAN,
  IRON_RULES,
  PHASES,
  PLAN_META,
  PROBLEMS,
  ROADMAP_WEEKS,
  SYSTEM_DESIGN_CASES,
  TARGET_ROLES,
  TIMETABLE,
  TOOLKIT,
  formatDateLong,
  getDateForPlanDay,
  getPhaseMeta,
  minutesToClock,
  AI_ENGINEER_SKILLS,
  INTERVIEW_ROUNDS,
  COMPANY_PLAYBOOK,
  PYTHON_CURRICULUM,
  PYTHON_QA,
  PROJECTS,
} from './data';
import { useProgressStore } from './useProgressStore';

const VIEWS = [
  { id: 'daily', label: 'Daily Plan' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'python', label: 'Python Mastery' },
  { id: 'core', label: 'Core + SQL' },
  { id: 'problems', label: 'Problem Bank' },
  { id: 'projects', label: 'Projects' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'grid', label: '60-Day Grid' },
  { id: 'ai', label: 'AI Engineer' },
];

const PY_TOPICS = ['all', 'Core', 'OOP', 'Advanced', 'Data'];

const DAILY_LABELS = ['Pick 1', 'Pick 2', 'Pick 3'];

function App() {
  const [activeView, setActiveView] = useState('daily');
  const [problemFilter, setProblemFilter] = useState('all');
  const [problemSearch, setProblemSearch] = useState('');
  const [pyTopic, setPyTopic] = useState('all');
  const [pySearch, setPySearch] = useState('');
  const [liveNow, setLiveNow] = useState(new Date());

  const {
    progress,
    toggleTask,
    toggleProblem,
    setNote,
    toggleCompleteDay,
    selectDay,
    startFromTomorrow,
    resetAll,
    syncMode,
  } = useProgressStore();

  const day = progress.selectedDay;
  const phase = getPhaseMeta(day);
  const dayPlan = DAY_PLAN[day] ?? DAY_PLAN[1];
  const week = ROADMAP_WEEKS.find((item) => item.id === dayPlan.weekId) ?? ROADMAP_WEEKS[0];
  const planStartDate = useMemo(() => new Date(`${progress.startDate}T00:00:00`), [progress.startDate]);
  const selectedDayDate = useMemo(() => getDateForPlanDay(progress.startDate, day), [progress.startDate, day]);
  const planEndDate = useMemo(() => getDateForPlanDay(progress.startDate, DAY_COUNT), [progress.startDate]);

  useEffect(() => {
    const timer = setInterval(() => setLiveNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const nowMinutes = liveNow.getHours() * 60 + liveNow.getMinutes();
  const currentBlock = TIMETABLE.find((block) => nowMinutes >= block.start && nowMinutes < block.end) ?? null;
  const nextBlock = TIMETABLE.find((block) => nowMinutes < block.start) ?? null;

  const timerLabel = useMemo(() => {
    const activeBlock = TIMETABLE.find((block) => nowMinutes >= block.start && nowMinutes < block.end);
    const nowSec = liveNow.getSeconds();

    if (activeBlock) {
      const left = Math.max(0, activeBlock.end * 60 - (nowMinutes * 60 + nowSec));
      const minutes = Math.floor((left % 3600) / 60);
      const seconds = left % 60;
      return `${activeBlock.title} ends in ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }

    if (nextBlock) {
      const left = Math.max(0, nextBlock.start * 60 - (nowMinutes * 60 + nowSec));
      const hours = Math.floor(left / 3600);
      const minutes = Math.floor((left % 3600) / 60);
      return `${nextBlock.title} starts in ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
    }

    return 'Day closed. Reset early and protect sleep.';
  }, [liveNow, nextBlock, nowMinutes]);

  const allProblemItems = useMemo(() => Object.values(PROBLEMS), []);
  const dsaItems = dayPlan.dsa.map((id) => PROBLEMS[id]).filter(Boolean);
  const pythonItems = dayPlan.python.map((id) => PROBLEMS[id]).filter(Boolean);
  const revisionItems = dayPlan.revision.map((id) => PROBLEMS[id]).filter(Boolean);
  const todayCoreQuestion = CSE_QUESTIONS.find((item) => item.id === dayPlan.coreQuestionId) ?? CSE_QUESTIONS[0];
  const todayCoreSubject = CSE_CORE_SUBJECTS.find((item) => item.id === dayPlan.coreSubjectId) ?? CSE_CORE_SUBJECTS[0];
  const todaySystemCase = SYSTEM_DESIGN_CASES.find((item) => item.id === dayPlan.systemCaseId) ?? SYSTEM_DESIGN_CASES[0];

  const { taskTotal, taskDone } = useMemo(() => {
    const total = TIMETABLE.reduce((acc, block) => acc + block.tasks.length, 0);
    let done = 0;
    TIMETABLE.forEach((block, blockIndex) => {
      block.tasks.forEach((_, taskIndex) => {
        if (progress.tasksDone[`${day}_${blockIndex}_${taskIndex}`]) done += 1;
      });
    });
    return { taskTotal: total, taskDone: done };
  }, [day, progress.tasksDone]);

  const visibleProblems = useMemo(() => allProblemItems.filter((problem) => {
    const matchesFilter = problemFilter === 'all' ? true : problem.tag === problemFilter;
    const matchesSearch = problem.name.toLowerCase().includes(problemSearch.toLowerCase());
    return matchesFilter && matchesSearch;
  }), [allProblemItems, problemFilter, problemSearch]);

  const autoPlanPriorities = useMemo(() => {
    const missed = [];
    for (let d = 1; d < day; d++) {
      const pastPlan = DAY_PLAN[d];
      if (!pastPlan) continue;
      [...pastPlan.dsa, ...pastPlan.python].forEach(id => {
        if (!progress.solvedProblems[id] && !missed.includes(id)) {
          missed.push(id);
        }
      });
    }
    return missed.slice(0, 3).map(id => PROBLEMS[id]).filter(Boolean);
  }, [day, progress.solvedProblems]);

  const completion = taskTotal ? Math.round((taskDone / taskTotal) * 100) : 0;
  const solvedProblemCount = allProblemItems.filter((problem) => progress.solvedProblems[problem.id]).length;
  const revisedTheoryCount = CSE_QUESTIONS.filter((item) => progress.solvedProblems[item.id]).length;
  const designDoneCount = SYSTEM_DESIGN_CASES.filter((item) => progress.solvedProblems[`system:${item.id}`]).length;
  const doneDays = Object.keys(progress.completedDays).length;
  const pyChapterDone = PYTHON_CURRICULUM.filter((item) => progress.solvedProblems[item.id]).length;
  const pyQADone = PYTHON_QA.filter((item) => progress.solvedProblems[item.id]).length;
  const projectDone = PROJECTS.filter((item) => progress.solvedProblems[item.id]).length;
  const visiblePyQA = useMemo(() => PYTHON_QA.filter((item) => {
    const matchesTopic = pyTopic === 'all' ? true : item.topic === pyTopic;
    const matchesSearch = item.question.toLowerCase().includes(pySearch.toLowerCase());
    return matchesTopic && matchesSearch;
  }), [pyTopic, pySearch]);

  const renderDailyCards = (items, style = '') => (
    <div className={`pick-grid ${style}`.trim()}>
      {items.map((problem, index) => (
        <button
          key={problem.id}
          className={`pick-card ${style} ${progress.solvedProblems[problem.id] ? 'done' : ''}`.trim()}
          onClick={() => toggleProblem(problem.id)}
        >
          <div className="pick-top">
            <span className={`priority-badge ${style === 'warmup' ? 'soft' : ''}`.trim()}>
              {style === 'revision' ? `Re-solve ${index + 1}` : DAILY_LABELS[index] ?? 'Pick'}
            </span>
            <span className="source-badge">{problem.sourceLabel}</span>
          </div>
          <h4>{problem.name}</h4>
          <p>{problem.tag} · {problem.level}</p>
        </button>
      ))}
    </div>
  );

  const renderView = () => {
    if (activeView === 'roadmap') {
      return (
        <section className="stack">
          <section className="panel stack">
            <div className="panel-head">
              <h3>{PLAN_META.title}</h3>
              <p>{PLAN_META.subtitle}</p>
            </div>
            <p className="section-copy">{PLAN_META.summary}</p>
            <div className="stats-grid">
              {PLAN_META.stats.map((item) => (
                <article key={item.label} className="stat-card">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="panel stack">
            <div className="panel-head">
              <h3>Your Target Roles</h3>
              <p>Every part of the tracker is tuned to these interviews.</p>
            </div>
            <div className="role-grid">
              {TARGET_ROLES.map((item) => (
                <article key={item.title} className="role-card">
                  <p className="eyebrow">{item.title}</p>
                  <h4>{item.role}</h4>
                  <span>{item.package}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="panel stack">
            <div className="panel-head">
              <h3>60-Day Roadmap</h3>
              <p>Short, focused, and easy to follow day by day.</p>
            </div>
            <div className="phase-grid">
              {PHASES.map((item) => (
                <article key={item.id} className="phase-card" style={{ '--phase': item.color }}>
                  <span className="phase-index">0{item.id}</span>
                  <h4>{item.name}</h4>
                  <p>Days {item.start}-{item.end}</p>
                  <small>{item.focus}</small>
                </article>
              ))}
            </div>
            <div className="roadmap-grid">
              {ROADMAP_WEEKS.map((item) => (
                <article key={item.id} className="roadmap-card">
                  <div className="list-meta-row">
                    <div>
                      <p className="eyebrow">{item.label}</p>
                      <h4>{item.title}</h4>
                    </div>
                    <span className="focus-pill subtle">{item.days}</span>
                  </div>
                  <ul>
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </section>
      );
    }

    if (activeView === 'python') {
      return (
        <section className="stack">
          <section className="panel stack">
            <div className="panel-head">
              <h3>Python Curriculum</h3>
              <p>{pyChapterDone}/{PYTHON_CURRICULUM.length} chapters done · full Complete Python Notes path</p>
            </div>
            <div className="roadmap-grid">
              {PYTHON_CURRICULUM.map((ch) => {
                const done = Boolean(progress.solvedProblems[ch.id]);
                return (
                  <article key={ch.id} className={`roadmap-card ${done ? 'done' : ''}`}>
                    <div className="list-meta-row">
                      <div>
                        <p className="eyebrow">Chapter {ch.chapter} · {ch.days}</p>
                        <h4>{ch.title}</h4>
                      </div>
                      <button className={`check ${done ? 'done' : ''}`} onClick={() => toggleProblem(ch.id)}>
                        {done ? '✓' : ''}
                      </button>
                    </div>
                    <ul>
                      {ch.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="panel stack">
            <div className="panel-head">
              <h3>Python Interview Q&amp;A</h3>
              <p>{pyQADone}/{PYTHON_QA.length} answers revised · {visiblePyQA.length} shown</p>
            </div>
            <div className="problem-controls">
              <input
                className="problem-search"
                value={pySearch}
                onChange={(event) => setPySearch(event.target.value)}
                placeholder="Search Python questions..."
              />
              <select className="problem-filter" value={pyTopic} onChange={(event) => setPyTopic(event.target.value)}>
                {PY_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>{topic === 'all' ? 'All Topics' : topic}</option>
                ))}
              </select>
            </div>
            <ul className="problem-list">
              {visiblePyQA.map((item) => {
                const done = Boolean(progress.solvedProblems[item.id]);
                return (
                  <li key={item.id} className="today-focus-item">
                    <button className={`check ${done ? 'done' : ''}`} onClick={() => toggleProblem(item.id)}>
                      {done ? '✓' : ''}
                    </button>
                    <div className="question-content">
                      <div className="list-meta-row">
                        <strong>{item.question}</strong>
                        <span className="focus-pill subtle">{item.topic} · {item.level}</span>
                      </div>
                      <div className="answer-box">
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </section>
      );
    }

    if (activeView === 'projects') {
      const buildCount = PROJECTS.filter((proj) => proj.tier === 'Build').length;
      return (
        <section className="panel stack">
          <div className="panel-head">
            <h3>AI Engineering Projects</h3>
            <p>{projectDone}/{PROJECTS.length} done · curated from the BASWE 15-project guide</p>
          </div>
          <article className="focus-card accent-a">
            <div className="focus-head">
              <span className="focus-label">Strategy</span>
              <span className="focus-pill">Build {buildCount}, not 15</span>
            </div>
            <p>The guide&apos;s own rule: two deep, polished projects beat five shallow ones. Build the {buildCount} marked <strong>Build</strong> first (each ~2 weeks); add a <strong>Stretch</strong> pick only if time allows. One week per project only covers the MVP (phases 1-3) — the polish phases are what make it portfolio-grade.</p>
          </article>
          <div className="playbook-grid">
            {PROJECTS.map((proj) => {
              const done = Boolean(progress.solvedProblems[proj.id]);
              return (
                <article key={proj.id} className={`playbook-card ${done ? 'done' : ''}`}>
                  <div className="list-meta-row">
                    <p className="eyebrow">BASWE #{proj.num} · {proj.effort}</p>
                    <button className={`check ${done ? 'done' : ''}`} onClick={() => toggleProblem(proj.id)}>
                      {done ? '✓' : ''}
                    </button>
                  </div>
                  <div className="list-meta-row">
                    <h4>{proj.title}</h4>
                    <span className={`focus-pill ${proj.tier === 'Build' ? '' : 'subtle'}`}>{proj.tier}</span>
                  </div>
                  <p className="subject-angle">{proj.stack}</p>
                  <p>{proj.build}</p>
                  <div className="answer-box">
                    <p><strong>Why it lands:</strong> {proj.whyItLands}</p>
                  </div>
                  <p className="eyebrow">Build plan</p>
                  <ul>
                    {proj.phases.map((phase) => (
                      <li key={phase}>{phase}</li>
                    ))}
                  </ul>
                  <p className="subject-angle"><strong>Headline metric:</strong> {proj.proof}</p>
                  <div className="answer-box">
                    <p><strong>Interview:</strong> {proj.talkingPoint}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      );
    }

    if (activeView === 'core') {
      return (
        <section className="stack">
          <section className="panel stack">
            <div className="panel-head">
              <h3>Core + SQL Revision</h3>
              <p>{revisedTheoryCount}/{CSE_QUESTIONS.length} interview answers revised</p>
            </div>
            <div className="cse-grid">
              {CSE_CORE_SUBJECTS.map((subject) => (
                <article key={subject.id} className={`cse-card ${subject.id === todayCoreSubject.id ? 'today' : ''}`}>
                  <div className="subject-head">
                    <div>
                      <span className="subject-tag">{subject.short}</span>
                      <h4>{subject.name}</h4>
                    </div>
                    {subject.id === todayCoreSubject.id ? <span className="focus-pill">Today</span> : null}
                  </div>
                  <p className="subject-angle">{subject.angle}</p>
                  <ul>
                    {subject.checklist.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="panel stack">
            <div className="panel-head">
              <h3>Today's Interview Focus</h3>
              <p>Explain one theory answer and one design case out loud today.</p>
            </div>
            <ul className="problem-list">
              {[todayCoreQuestion].map((question) => (
                <li key={question.id} className="today-focus-item">
                  <button className={`check ${progress.solvedProblems[question.id] ? 'done' : ''}`} onClick={() => toggleProblem(question.id)}>
                    {progress.solvedProblems[question.id] ? '✓' : ''}
                  </button>
                  <div className="question-content">
                    <div className="list-meta-row">
                      <strong>{question.subject} Theory</strong>
                      <span className="focus-pill">Today's Focus</span>
                    </div>
                    <p className="question-text">{question.question}</p>
                    {question.answer && (
                      <div className="answer-box">
                        <p>{question.answer}</p>
                        {question.youtube && (
                          <a href={question.youtube} target="_blank" rel="noreferrer" className="youtube-link">
                            ► Watch Video
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div className="pattern-grid">
              {[todaySystemCase].map((item) => {
                const done = Boolean(progress.solvedProblems[`system:${item.id}`]);
                return (
                  <article key={item.id} className={`pattern-card ${done ? 'done' : ''} today-focus-item`}>
                    <div className="pattern-head">
                      <button className={`check ${done ? 'done' : ''}`} onClick={() => toggleProblem(`system:${item.id}`)}>
                        {done ? '✓' : ''}
                      </button>
                      <div style={{ width: '100%' }}>
                        <div className="list-meta-row">
                          <h4>System Design: {item.title}</h4>
                          <span className="focus-pill">Today's Case</span>
                        </div>
                        <p>{item.prompt}</p>
                      </div>
                    </div>
                    <ul>
                      {item.checklist.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </section>
        </section>
      );
    }

    if (activeView === 'problems') {
      return (
        <section className="panel stack">
          <div className="panel-head">
            <h3>Problem Bank</h3>
            <p>{visibleProblems.length}/{allProblemItems.length} visible</p>
          </div>
          <div className="problem-controls">
            <input
              className="problem-search"
              value={problemSearch}
              onChange={(event) => setProblemSearch(event.target.value)}
              placeholder="Search problem name..."
            />
            <select className="problem-filter" value={problemFilter} onChange={(event) => setProblemFilter(event.target.value)}>
              <option value="all">All Topics</option>
              <option value="python">Python</option>
              <option value="array">Array</option>
              <option value="two-pointers">Two Pointers</option>
              <option value="sliding-window">Sliding Window</option>
              <option value="string">String</option>
              <option value="linked-list">Linked List</option>
              <option value="stack">Stack</option>
              <option value="binary-search">Binary Search</option>
              <option value="heap">Heap</option>
              <option value="tree">Tree</option>
              <option value="graph">Graph</option>
              <option value="backtracking">Backtracking</option>
              <option value="dp">DP</option>
              <option value="greedy">Greedy</option>
              <option value="intervals">Intervals</option>
              <option value="matrix">Matrix</option>
              <option value="trie">Trie</option>
              <option value="bit">Bit Manipulation</option>
              <option value="service-round">Service Round</option>
            </select>
          </div>
          <div className="bank-grid">
            {visibleProblems.map((problem) => (
              <button
                key={problem.id}
                className={`bank-item ${progress.solvedProblems[problem.id] ? 'done' : ''}`}
                onClick={() => toggleProblem(problem.id)}
              >
                <div className="bank-top">
                  <span>{problem.name}</span>
                  <span className="source-badge">{problem.sourceLabel}</span>
                </div>
                <small>{problem.tag} · {problem.level}</small>
              </button>
            ))}
          </div>
        </section>
      );
    }

    if (activeView === 'toolkit') {
      return (
        <section className="stack">
          <section className="panel stack">
            <div className="panel-head">
              <h3>Non-Negotiable Daily Schedule</h3>
              <p>Your day is fixed so decision fatigue disappears.</p>
            </div>
            <div className="schedule-grid">
              {TIMETABLE.map((block) => (
                <article key={block.title} className="schedule-card">
                  <p className="eyebrow">{minutesToClock(block.start)} - {minutesToClock(block.end)}</p>
                  <h4>{block.title}</h4>
                  <ul>
                    {block.tasks.map((task) => (
                      <li key={task}>{task}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <article className="schedule-card special">
              <p className="eyebrow">Saturday</p>
              <h4>Full Week Review</h4>
              <p>Re-solve all week problems without hints. No new content.</p>
            </article>
          </section>

          <section className="panel stack">
            <div className="panel-head">
              <h3>Your Complete Toolkit</h3>
              <p>Everything grouped so you never waste time hunting resources.</p>
            </div>
            <div className="tool-grid">
              {TOOLKIT.map((group) => (
                <article key={group.title} className="tool-card">
                  <h4>{group.title}</h4>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="panel stack">
            <div className="panel-head">
              <h3>Iron Rules</h3>
              <p>Break these and the plan stops compounding.</p>
            </div>
            <div className="rules-grid">
              {IRON_RULES.map((rule) => (
                <article key={rule.id} className="rule-card">
                  <span>{rule.icon}</span>
                  <h4>{rule.title}</h4>
                  <p>{rule.text}</p>
                </article>
              ))}
            </div>
          </section>
        </section>
      );
    }

    if (activeView === 'grid') {
      return (
        <section className="panel">
          <div className="panel-head">
            <h3>60-Day Grid</h3>
            <p>Jump to any day and instantly see the right tasks.</p>
          </div>
          <div className="day-grid">
            {Array.from({ length: DAY_COUNT }, (_, index) => index + 1).map((gridDay) => {
              const phaseMeta = getPhaseMeta(gridDay);
              return (
                <button
                  key={gridDay}
                  className={`day ${gridDay === day ? 'selected' : ''} ${progress.completedDays[gridDay] ? 'done' : ''}`}
                  style={{ '--phase': phaseMeta.color }}
                  onClick={() => {
                    selectDay(gridDay);
                    setActiveView('daily');
                  }}
                  title={`Day ${gridDay} · ${phaseMeta.name}`}
                >
                  {gridDay}
                </button>
              );
            })}
          </div>
        </section>
      );
    }

    if (activeView === 'ai') {
      return (
        <section className="stack">
          <section className="panel stack">
            <div className="panel-head">
              <h3>AI Engineer Stack Map</h3>
              <p>High-yield concepts to revise for AI engineering internship roles.</p>
            </div>
            <div className="ai-grid">
              {AI_ENGINEER_SKILLS.map((skill) => (
                <article key={skill.id} className="ai-card">
                  <div className="ai-card-header">
                    <h4>{skill.title}</h4>
                  </div>
                  <p>{skill.description}</p>
                  {skill.youtube && (
                    <a href={skill.youtube} target="_blank" rel="noreferrer" className="youtube-link mt-2">
                      ► Watch Tutorial
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="panel stack">
            <div className="panel-head">
              <h3>Internship Interview Rounds</h3>
              <p>Prepare every round type instead of guessing what comes next.</p>
            </div>
            <div className="round-grid">
              {INTERVIEW_ROUNDS.map((round) => (
                <article key={round.title} className="round-card">
                  <p className="eyebrow">{round.focus}</p>
                  <h4>{round.title}</h4>
                  <ul>
                    {round.checklist.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="panel stack">
            <div className="panel-head">
              <h3>Product + Startup Playbook</h3>
              <p>Use both tracks so you are ready for structured interviews and practical build rounds.</p>
            </div>
            <div className="playbook-grid">
              {COMPANY_PLAYBOOK.map((track) => (
                <article key={track.title} className="playbook-card">
                  <p className="eyebrow">{track.focus}</p>
                  <h4>{track.title}</h4>
                  <p>{track.proof}</p>
                  <ul>
                    {track.checklist.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </section>
      );
    }

    return (
      <>
        <section className="panel battle-plan">
          <div className="battle-copy">
            <p className="chip">{PLAN_META.title}</p>
            <h2>{PLAN_META.subtitle}</h2>
            <p>{PLAN_META.summary}</p>
          </div>
          <div className="stats-grid compact">
            {PLAN_META.stats.map((item) => (
              <article key={item.label} className="stat-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="hero">
          <article className="hero-spotlight">
            <p className="eyebrow">Today&apos;s Mission</p>
            <h3>Day {day} · {dayPlan.dayType === 'review' ? 'Review Day' : dayPlan.dayType === 'mock' ? 'Mock Day' : 'Build Day'}</h3>
            <p>{dayPlan.mission}</p>
            <p className="timer-live">{timerLabel}</p>
          </article>
          <article>
            <p className="eyebrow">Current Phase</p>
            <h3>{phase.name}</h3>
            <p>{phase.focus}</p>
          </article>
          <article>
            <p className="eyebrow">Current Sprint</p>
            <h3>{week.label}</h3>
            <p>{week.title}</p>
          </article>
          <article>
            <p className="eyebrow">Progress Today</p>
            <h3>{completion}%</h3>
            <div className="bar">
              <div style={{ width: `${completion}%` }} />
            </div>
            <p>{taskDone}/{taskTotal} schedule tasks done</p>
          </article>
          <article className="cta-card">
            <p className="eyebrow">Close Day</p>
            <button className="primary" onClick={() => toggleCompleteDay(day)}>
              {progress.completedDays[day] ? 'Day Completed' : 'Mark Day Complete'}
            </button>
          </article>
        </section>

        <section className="panel daily-guide">
          <div className="panel-head">
            <h3>Mission Control</h3>
            <p>{dayPlan.special}</p>
          </div>
          <div className="guide-strip">
            <article>
              <p className="eyebrow">Do Now</p>
              <h4>{currentBlock ? currentBlock.title : 'Recovery / Deep Rest'}</h4>
              <span>{currentBlock ? `${minutesToClock(currentBlock.start)} - ${minutesToClock(currentBlock.end)}` : 'Outside active schedule'}</span>
            </article>
            <article>
              <p className="eyebrow">Do Next</p>
              <h4>{nextBlock ? nextBlock.title : 'Shut down properly'}</h4>
              <span>{nextBlock ? `${minutesToClock(nextBlock.start)} - ${minutesToClock(nextBlock.end)}` : 'No more work tonight'}</span>
            </article>
            <article>
              <p className="eyebrow">Revision Focus</p>
              <h4>{todayCoreSubject.short} + {todaySystemCase.title}</h4>
              <span>One theory answer, one design explanation, one notebook review.</span>
            </article>
          </div>
        </section>

        <section className="grid-two">
          <div className="stack">
            <section className="panel">
              <div className="panel-head">
                <h3>Daily Checklist</h3>
                <p>Simple checklist so you can finish today fast.</p>
              </div>
              <div className="timeline">
                {TIMETABLE.map((block, blockIndex) => {
                  const active = nowMinutes >= block.start && nowMinutes < block.end;
                  const passed = nowMinutes >= block.end;
                  return (
                    <article key={block.title} className={`time-card ${active ? 'active' : ''} ${passed ? 'passed' : ''}`}>
                      <header>
                        <div>
                          <h4>{block.title}</h4>
                          <span>{minutesToClock(block.start)} - {minutesToClock(block.end)}</span>
                        </div>
                        {active ? <span className="live-pill">Live</span> : null}
                      </header>
                      <ul>
                        {block.tasks.map((task, taskIndex) => {
                          const key = `${day}_${blockIndex}_${taskIndex}`;
                          const checked = Boolean(progress.tasksDone[key]);
                          return (
                            <li key={task}>
                              <button className={`check ${checked ? 'done' : ''}`} onClick={() => toggleTask(day, blockIndex, taskIndex)}>
                                {checked ? '✓' : ''}
                              </button>
                              <span className={checked ? 'done-text' : ''}>{task}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="panel stack">
              <div className="panel-head">
                <h3>Quick Revision</h3>
                <p>Two extra revision cards so theory and design stay fresh.</p>
              </div>
              <div className="focus-stack">
                <article className="focus-card accent-a">
                  <div className="focus-head">
                    <span className="focus-label">Core Question</span>
                    <button className={`mini-toggle ${progress.solvedProblems[todayCoreQuestion.id] ? 'done' : ''}`} onClick={() => toggleProblem(todayCoreQuestion.id)}>
                      {progress.solvedProblems[todayCoreQuestion.id] ? 'Done' : 'Mark'}
                    </button>
                  </div>
                  <h4>{todayCoreSubject.name}</h4>
                  <p>{todayCoreQuestion.question}</p>
                </article>
                <article className="focus-card accent-b">
                  <div className="focus-head">
                    <span className="focus-label">System Design</span>
                    <button className={`mini-toggle ${progress.solvedProblems[`system:${todaySystemCase.id}`] ? 'done' : ''}`} onClick={() => toggleProblem(`system:${todaySystemCase.id}`)}>
                      {progress.solvedProblems[`system:${todaySystemCase.id}`] ? 'Done' : 'Mark'}
                    </button>
                  </div>
                  <h4>{todaySystemCase.title}</h4>
                  <p>{todaySystemCase.prompt}</p>
                </article>
              </div>
            </section>
          </div>

          <div className="stack">
            {autoPlanPriorities.length > 0 && (
              <section className="panel stack auto-plan-section">
                <div className="panel-head">
                  <h3>Auto-Pilot Recovery</h3>
                  <p>Dynamically planned from missed past tasks.</p>
                </div>
                {renderDailyCards(autoPlanPriorities, 'priority')}
              </section>
            )}

            <section className="panel stack">
              <div className="panel-head">
                <h3>Today&apos;s DSA Picks</h3>
                <p>Open these first. No deciding, just solve.</p>
              </div>
              {renderDailyCards(dsaItems)}
              <div className="panel-head compact">
                <h3>Revision Queue</h3>
                <p>Re-solve these today before you close.</p>
              </div>
              {renderDailyCards(revisionItems, 'revision')}
              <div className="panel-head compact">
                <h3>Python Depth</h3>
                <p>Short Python drills to keep your backend edge strong.</p>
              </div>
              {renderDailyCards(pythonItems, 'warmup')}
            </section>

            <section className="panel stack">
              <div className="panel-head">
                <h3>Notes + Tomorrow Queue</h3>
                <p>Write mistakes once so revision becomes easy later.</p>
              </div>
              <textarea
                rows="6"
                value={progress.dayNotes[day] ?? ''}
                onChange={(event) => setNote(day, event.target.value)}
                placeholder="Write mistakes, pattern names, the correct logic, and tomorrow's first problem."
              />
            </section>
          </div>
        </section>
      </>
    );
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          <p className="chip">{PLAN_META.title}</p>
          <h1>{PLAN_META.subtitle}</h1>
          <p>{PLAN_META.summary}</p>
        </div>

        <div className="sync-card">
          <p className="sync-title">Single User Mode</p>
          <p>Sync: <strong>{syncMode}</strong></p>
          <p className="sync-sub">Progress saves automatically so you can restart fast every day.</p>
          <button className="ghost" onClick={() => startFromTomorrow()}>
            Start Plan From Today
          </button>
          <button className="ghost danger" onClick={() => {
            if (window.confirm('Reset all 60-day progress?')) resetAll();
          }}>
            Reset All Progress
          </button>
        </div>

        <div className="metrics">
          <article>
            <h2>{day}</h2>
            <p>Current Day</p>
          </article>
          <article>
            <h2>{progress.streak}</h2>
            <p>Streak</p>
          </article>
          <article>
            <h2>{solvedProblemCount}</h2>
            <p>Problems Solved</p>
          </article>
          <article>
            <h2>{doneDays}/{DAY_COUNT}</h2>
            <p>Completed Days</p>
          </article>
          <article>
            <h2>{revisedTheoryCount}</h2>
            <p>Theory Revised</p>
          </article>
          <article>
            <h2>{designDoneCount}</h2>
            <p>Design Cases</p>
          </article>
        </div>

        <nav className="side-nav">
          {VIEWS.map((view) => (
            <button key={view.id} className={`side-nav-item ${activeView === view.id ? 'active' : ''}`} onClick={() => setActiveView(view.id)}>
              {view.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="content">
        <header className="topbar">
          <div>
            <h2>{VIEWS.find((view) => view.id === activeView)?.label}</h2>
            <p>Day {day} · {phase.name} · {formatDateLong(selectedDayDate)}</p>
          </div>
          <div className="clock-wrap">
            <span>Start: {formatDateLong(planStartDate)} · End: {formatDateLong(planEndDate)}</span>
            <strong>{liveNow.toLocaleTimeString('en-IN')}</strong>
          </div>
        </header>
        {renderView()}
      </main>
    </div>
  );
}

export default App;
