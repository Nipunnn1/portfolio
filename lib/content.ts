export type Lens = "eng" | "ai" | "data" | "qa" | "pm" | "ba" | "po";

export const LENSES: { id: Lens; label: string; short: string; pitch: string }[] = [
  {
    id: "eng",
    label: "Software Engineer",
    short: "Engineer",
    pitch:
      "I've written code across the stack: React front ends, Node/PHP APIs, vision models in Python and embedded C on an Arduino. I test my work and only report numbers I've measured.",
  },
  {
    id: "ai",
    label: "AI / ML Engineer",
    short: "AI/ML",
    pitch:
      "I've built computer vision systems in Python with MediaPipe and YOLO, including real-time pose tracking and food detection, and tuned them to run on an ordinary laptop.",
  },
  {
    id: "data",
    label: "Data Analyst",
    short: "Data",
    pitch:
      "I've worked with SQL, Pandas, NumPy, R and Excel. In my projects I validate data before using it, so the reports built on it can be trusted.",
  },
  {
    id: "qa",
    label: "QA / Test Engineer",
    short: "QA",
    pitch:
      "I test the edge cases on purpose: bad input, low-confidence frames, broken data. Every number on this site comes from tests I ran, and I note how I measured it.",
  },
  {
    id: "pm",
    label: "Product Manager",
    short: "PM",
    pitch:
      "I start with what the user is struggling with, keep the first version small, and decide how I'll measure success before I build.",
  },
  {
    id: "ba",
    label: "Business Analyst",
    short: "Analyst",
    pitch:
      "I look at how a task is done today, find the slow or repetitive steps, and turn that into requirements or automation that work on real data.",
  },
  {
    id: "po",
    label: "Product Owner",
    short: "PO",
    pitch:
      "I break a goal into a prioritised backlog with clear acceptance criteria, and I write down the trade-offs so the team knows why things are ordered the way they are.",
  },
];

export const PROFILE = {
  name: "Kamineni Nipun",
  displayName: "Nipun Kamineni",
  email: "i.nipun.kamineni@gmail.com",
  linkedin: "https://www.linkedin.com/in/nipun-kamineni-7b87aa342",
  github: "https://github.com/Nipunnn1",
  resume: "/Kamineni_Nipun_Resume.pdf",
  school: "Vellore Institute of Technology, Chennai",
  degree: "B.Tech, Computer Science & Engineering (AI & Robotics)",
  years: "2023 – 2027",
  cgpa: "8.61",
};

export const STATS = [
  { value: "95%", label: "less manual job-tracking work after automating it" },
  { value: "11", label: "exercises tracked in real time with pose estimation" },
  { value: "99%", label: "robotic-arm positioning accuracy on the Agribot" },
  { value: "8.61", label: "CGPA in CSE (AI & Robotics) at VIT Chennai" },
];

export const PROCESS: {
  step: string;
  title: string;
  body: string;
  artifacts: string;
  lens: Lens[];
}[] = [
  {
    step: "01",
    title: "Frame",
    body: "Who has the problem, how often, and what it costs them. I try to write it in one sentence before starting.",
    artifacts: "Problem statement · stakeholder map · as-is process",
    lens: ["pm", "ba", "data"],
  },
  {
    step: "02",
    title: "Scope",
    body: "Pick the smallest version that proves the idea. Everything else goes on a backlog with a reason attached.",
    artifacts: "MVP definition · user stories · acceptance criteria",
    lens: ["pm", "po"],
  },
  {
    step: "03",
    title: "Build",
    body: "Small modules with clear interfaces, so the vision model, the API and the UI can each change without breaking the others.",
    artifacts: "Architecture sketch · working increments",
    lens: ["eng", "po", "ai"],
  },
  {
    step: "04",
    title: "Test",
    body: "I test the edge cases: low-confidence frames, broken listings, servo drift. The numbers on my resume come from these tests.",
    artifacts: "Thresholds · exception paths · success-rate logs",
    lens: ["eng", "ba", "qa", "ai", "data"],
  },
  {
    step: "05",
    title: "Explain",
    body: "I write up each project so someone else can understand it, whether that's a teammate, a recruiter or a judge at Technoxian.",
    artifacts: "Case studies · demos · READMEs",
    lens: ["eng", "ai", "data", "qa", "pm", "ba", "po"],
  },
];

export type CaseStudy = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  oneLiner: string;
  domain: string;
  stack: string[];
  repo?: string;
  problem: string;
  users: { who: string; need: string }[];
  constraints: string[];
  approach: { title: string; body: string }[];
  diagram: "gym" | "jobs" | "agri";
  decisions: { decision: string; why: string; tradeoff: string }[];
  testing: string[];
  results: { value: string; label: string }[];
  next: string[];
  lensNotes: Record<Lens, string>;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "job-tracker",
    index: "01",
    title: "AI Job Tracker Automation",
    kicker: "Process automation · Business analysis",
    oneLiner:
      "Turned a daily routine of copying job listings into a spreadsheet into an automated pipeline that collects, filters, validates and reports on its own.",
    domain: "Automation / RPA",
    stack: ["UiPath Studio", "Automation Cloud", "Excel", "Gmail", "APIs"],
    problem:
      "Tracking job openings across several sites meant checking each portal, copying details into a sheet, dropping duplicates and irrelevant roles, and remembering to follow up. It was repetitive, easy to get wrong, and it ate the time that should have gone into the applications themselves.",
    users: [
      { who: "Job seekers (myself first)", need: "One trusted, up-to-date list of relevant openings without the daily manual sweep." },
      { who: "Anyone reviewing progress", need: "A readable status report: what's new, what's applied, what's pending." },
    ],
    constraints: [
      "Sources structure their data differently and change without notice",
      "Bad rows can't silently reach the report",
      "Updates should arrive without opening the tool",
    ],
    approach: [
      { title: "Mapped the as-is process", body: "Wrote down every manual step (visit, read, filter, copy, dedupe, update, remind) and noted which ones were rule-based enough to automate." },
      { title: "Designed the to-be workflow", body: "Extract, filter, validate, store and notify became separate stages in UiPath, so a failure in one stage stays in that stage." },
      { title: "Built validation and exception handling", body: "Each record is checked before it's written. When a source fails, the error is caught and logged and the run continues." },
      { title: "Automated the reporting", body: "Excel-based reports plus Gmail notifications for new openings and application-status changes." },
    ],
    diagram: "jobs",
    decisions: [
      { decision: "RPA (UiPath) over a custom scraper", why: "Faster to build and change, with orchestration and scheduling built into Automation Cloud", tradeoff: "Less fine-grained control than hand-written code" },
      { decision: "Excel as the system of record", why: "Everyone can already read it, with no new tool to learn", tradeoff: "Not a real database; fine at this scale" },
      { decision: "Validate before storing, not after", why: "Bad rows never reach the report, so people can trust what they see", tradeoff: "Slightly slower runs" },
    ],
    testing: [
      "Ran the workflow against varied and malformed listings to exercise every exception path",
      "Tracked run outcomes to measure the automation success rate over time",
      "Checked filtered output against manual review to confirm relevant roles weren't being dropped",
    ],
    results: [
      { value: "~95%", label: "reduction in manual tracking effort" },
      { value: "~99%", label: "automation success rate" },
      { value: "0", label: "daily manual copy-paste sweeps" },
    ],
    next: [
      "Score listings for relevance with an LLM instead of keyword rules",
      "Move storage to a database and add a small dashboard",
      "Track conversion from applied to interview to offer, to see which sources pay off",
    ],
    lensNotes: {
      eng: "Staged workflow with explicit exception handling. Failures stay in one stage and get logged; they don't take down the whole run.",
      ai: "Filtering uses keyword rules for now. The next step I've planned is scoring listings for relevance with an LLM.",
      data: "Most of this is about data quality: every record is validated before it's stored, duplicates are removed, and the Excel report only uses clean rows.",
      qa: "I ran the workflow on varied and malformed listings to hit every exception path, and tracked run results to measure the ~99% success rate.",
      pm: "I measured success by how much manual work it removed, not by how many features it had. It cut about 95% of the manual effort.",
      ba: "I mapped the current process, found the rule-based steps, designed the new process, and added data checks so the report can be trusted.",
      po: "Clear acceptance criteria per stage: a valid record is stored, an invalid one is logged, and a new opening triggers an email.",
    },
  },
  {
    id: "gym-tracker",
    index: "02",
    title: "AI Gym Tracker + Nutrition Assistant",
    kicker: "Computer vision · Product design",
    oneLiner:
      "A webcam-based trainer that counts reps, scores your form from 0 to 100 across 11 exercises, and recognises food so you can look up its nutrition.",
    domain: "AI / Computer Vision",
    stack: ["Python", "OpenCV", "MediaPipe", "YOLO", "Ultralytics", "React", "TypeScript", "Node.js"],
    repo: "https://github.com/Nipunnn1/AI_gym_tracker",
    problem:
      "People who train alone get no feedback on form, so they either lose count or quietly build bad habits that lead to injury. Nutrition lives in a separate app, which means workouts and food never get looked at together.",
    users: [
      { who: "Solo gym-goers & home trainees", need: "Real-time rep counting and an honest read on their form, with no trainer present." },
      { who: "Fitness-conscious eaters", need: "Snap a meal and get its calories and macros without typing anything." },
    ],
    constraints: [
      "Must run in real time on an ordinary laptop webcam",
      "Pose landmarks are noisy; poor lighting and occlusion are normal",
      "Two separate ML problems (pose and food) inside one product",
    ],
    approach: [
      { title: "Pose pipeline", body: "MediaPipe pose estimation on a 640×480 webcam stream. Frames with landmark confidence below 0.5 are thrown out so noise can't count as a rep." },
      { title: "Joint-angle engine", body: "Joint angles (knee, elbow, hip…) drive exercise-stage detection (up/down), and the rep counter only advances on a full stage cycle." },
      { title: "Form score, 0–100", body: "Measured angles are compared with the target range for each exercise, so the user gets one number they can act on." },
      { title: "Food recognition", body: "A YOLO model labels the food in an image, and those labels are matched against a structured nutrition dataset for calories, protein, carbs and fat." },
      { title: "One dashboard", body: "A React/TypeScript front end on a Node/Express API brings training and nutrition into the same place." },
    ],
    diagram: "gym",
    decisions: [
      { decision: "640×480 input resolution", why: "Keeps pose inference real-time on everyday hardware", tradeoff: "Less detail for small joints at a distance" },
      { decision: "0.5 pose-confidence threshold", why: "Throws out jittery frames that would cause phantom reps", tradeoff: "Some valid frames are dropped in poor light" },
      { decision: "A single 0–100 form score", why: "Users act on one number; raw angles mean nothing to most people", tradeoff: "Hides which joint was wrong unless the user digs in" },
      { decision: "Unify fitness and nutrition", why: "Training and diet are one goal for the user, not two apps", tradeoff: "More scope, so the two modules are kept separate behind the API" },
    ],
    testing: [
      "Checked rep counts against manual counts across the 11 exercises",
      "Stress-tested with partial occlusion and varied lighting to tune the 0.5 threshold",
      "Handled the case where a detected food has no nutrition match: the user is told, instead of being shown a guess",
    ],
    results: [
      { value: "11", label: "exercises with rep counting & stage detection" },
      { value: "0–100", label: "real-time form score from joint angles" },
      { value: "2-in-1", label: "workout + nutrition in one product" },
    ],
    next: [
      "Per-joint coaching cues (\"knees past toes\") instead of only a score",
      "Voice feedback so users don't have to look at the screen mid-set",
      "Portion estimation so the macros reflect what's actually on the plate",
    ],
    lensNotes: {
      eng: "Two ML pipelines (MediaPipe pose and YOLO detection) behind a Node/Express API with a React/TS front end, each module swappable on its own.",
      ai: "Two models in one product: MediaPipe for pose estimation and YOLO for food detection, with a 0.5 confidence threshold to drop noisy frames.",
      data: "Food labels from YOLO are matched against a structured nutrition dataset. When there's no match, the user is told instead of being shown a guess.",
      qa: "I checked rep counts against manual counts for all 11 exercises, and tested in poor lighting and with partial occlusion to tune the confidence threshold.",
      pm: "I chose a single 0–100 score because raw joint angles don't mean much to most users. One number is easier to act on mid-set.",
      ba: "The requirement was turned into measurable rules: confidence ≥ 0.5, angle ranges per exercise, and an explicit 'no match' state for missing nutrition data.",
      po: "Scoped as a backlog: rep counting → stage detection → form score → food detection → nutrition lookup. Each step is shippable and usable by itself.",
    },
  },
  {
    id: "agribot",
    index: "03",
    title: "Agribot: Fruit-Harvesting Robot",
    kicker: "Embedded systems · Hardware product",
    oneLiner:
      "A low-cost, remotely operated robot with a 4-DOF arm that reaches fruit up to 180 cm high, presented at Technoxian 2025.",
    domain: "Robotics / Embedded",
    stack: ["Arduino Uno R3", "Embedded C", "Servo control", "Wheeled chassis"],
    repo: "https://github.com/Nipunnn1/Agricultural-Bot",
    problem:
      "Harvesting fruit by hand is slow, physically demanding and depends on available labour. Industrial harvesters exist, but they're priced far beyond small and mid-sized farms.",
    users: [
      { who: "Small & mid-sized farmers", need: "Help harvesting fruit at height without buying expensive machinery." },
      { who: "Farm workers", need: "Less ladder work and repetitive strain." },
    ],
    constraints: [
      "Low cost: built around a single Arduino Uno R3",
      "Uneven ground that moves the base while the arm is working",
      "Reach of up to 180 cm with a lightweight arm",
    ],
    approach: [
      { title: "4-DOF arm control", body: "Embedded C on an Arduino Uno R3 drives a four-degree-of-freedom arm for controlled fruit-picking motions." },
      { title: "Mobile base", body: "A wheeled platform built for stability on uneven agricultural ground." },
      { title: "Remote operation", body: "A human stays in the loop. The operator drives and positions the arm, keeping the system simple and safe." },
      { title: "Show & tell", body: "Presented in the Innovation ThemeBot category at Technoxian 2025." },
    ],
    diagram: "agri",
    decisions: [
      { decision: "Remote-operated, not autonomous", why: "Proves the mechanics and control first, at a fraction of the cost", tradeoff: "Still needs a human operator" },
      { decision: "Arduino Uno R3", why: "Cheap, well-documented, easy to repair in the field", tradeoff: "Limited compute leaves no room for on-board vision" },
      { decision: "Wheels over tracks", why: "Simpler and cheaper to build and maintain", tradeoff: "Less traction on very loose soil" },
    ],
    testing: [
      "Repeated positioning trials to measure arm accuracy (~99%)",
      "Reach tests up to 180 cm",
      "Drove the base across uneven surfaces to check stability while the arm was moving",
    ],
    results: [
      { value: "180 cm", label: "harvesting reach" },
      { value: "~99%", label: "arm positioning accuracy" },
      { value: "4-DOF", label: "robotic arm on a mobile base" },
    ],
    next: [
      "Computer vision for fruit detection and ripeness classification",
      "GPS-based navigation and obstacle avoidance",
      "Move from remote-operated to semi-autonomous picking",
    ],
    lensNotes: {
      eng: "Embedded C for controlling multiple servos in real time on an Arduino, which has very little memory and processing power.",
      ai: "V1 is remote-operated. The planned next step is computer vision for fruit detection and ripeness, building on the YOLO work from my gym tracker.",
      data: "The ~99% accuracy figure comes from many repeated positioning trials, not a single run.",
      qa: "I ran repeated positioning trials for accuracy, reach tests up to 180 cm, and stability tests on uneven ground with the arm moving.",
      pm: "Keeping cost low was the main goal. Making it remote-operated first kept the parts cheap enough for small farms.",
      ba: "Stakeholder fit came before features: farmers need affordability and repairability more than they need autonomy on day one.",
      po: "Planned in two stages: get the mechanics and control working first, then add vision and autonomy later.",
    },
  },
];

export const EXPERIENCE = {
  role: "Frontend Developer Intern",
  company: "TELUS International",
  place: "Noida",
  dates: "Jun 2025 – Jul 2025",
  points: [
    { tag: "Build", body: "Developed responsive interfaces in HTML, CSS, JavaScript and React, making the UI and user experience consistent across application modules." },
    { tag: "Integrate", body: "Implemented backend services in Node.js and PHP and connected RESTful APIs for data exchange between front end and server." },
    { tag: "Optimise", body: "Refactored reusable components and optimised database queries to improve performance, page-load times and reliability." },
  ],
  lensNotes: {
    eng: "Full-stack exposure in a production codebase: React on the front, Node/PHP and SQL at the back.",
    ai: "The front-end and API skills from here are what I used to build the React dashboard and Node/Express API for my AI gym tracker.",
    data: "I worked with SQL on the back end and optimised database queries to improve page-load times.",
    qa: "Refactoring shared components meant making sure changes didn't break the modules that depended on them.",
    pm: "I saw how UI consistency across modules shapes how users experience the product as a whole.",
    ba: "Performance work began with finding where the time went, in slow queries and duplicated components, before changing anything.",
    po: "Worked inside an existing team process, shipping changes that had to fit what was already there.",
  } as Record<Lens, string>,
};

export const SKILLS: { title: string; lens: Lens[]; items: string[] }[] = [
  {
    title: "Engineering",
    lens: ["eng"],
    items: ["Python", "C++", "Java", "C", "React", "TypeScript", "Node.js", "PHP", "REST APIs", "OpenCV", "MediaPipe", "YOLO", "DSA", "OOP"],
  },
  {
    title: "AI / ML",
    lens: ["ai"],
    items: ["Python", "Computer vision", "OpenCV", "MediaPipe", "YOLO / Ultralytics", "Pose estimation", "Object detection", "Confidence thresholds"],
  },
  {
    title: "Testing & QA",
    lens: ["qa"],
    items: ["Edge-case testing", "Exception handling", "Data validation", "Accuracy measurement", "Threshold tuning", "Regression checks", "Git"],
  },
  {
    title: "Product",
    lens: ["pm"],
    items: ["Problem framing", "MVP scoping", "Design Thinking", "User-centred trade-offs", "Success metrics", "Roadmapping"],
  },
  {
    title: "Data & Analysis",
    lens: ["data", "ba"],
    items: ["SQL", "R", "Pandas", "NumPy", "Excel reporting", "MySQL / NoSQL", "Process mapping", "Data validation"],
  },
  {
    title: "Delivery & Ops",
    lens: ["po"],
    items: ["Agile", "Backlog ordering", "Acceptance criteria", "DevOps", "UiPath / Automation Cloud", "AWS", "Linux", "Git"],
  },
];

export const RECOGNITION = [
  { title: "IBM: DevOps, Agile & Design Thinking", meta: "Certification · May 2025" },
  { title: "Technoxian 2025: Innovation ThemeBot", meta: "Presented the Agricultural Bot" },
];
