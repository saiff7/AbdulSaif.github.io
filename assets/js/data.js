/*
 * All portfolio content lives here. Edit this file to change what the site says.
 * Both index.html and projects.html are rendered from window.PORTFOLIO.
 *
 * Text may contain simple inline HTML (<strong>, &amp;) — it is your own trusted content.
 *
 * To add a project: copy one object in `projects`, give it a new unique `slug`,
 * and set `featured: true` if it should appear on the home page (keep it to 6).
 * Roman numerals and all counts are computed automatically.
 */
window.PORTFOLIO = {
  site: {
    name: "Mohammed Abdul Saif",
    shortName: "Abdul Saif",
    role: "Data &amp; AI Automation | Python · SQL · FastAPI · Power Platform",
    summary: "I build tools that catch costly data mistakes and automate slow manual work, using AI where it helps and keeping people in control.",
    location: "Boston, MA",
    url: "https://saiff7.github.io/AbdulSaif.github.io/",
    photo: { src: "assets/img/profile.webp", fallback: "assets/img/profile.jpg", width: 600, height: 800, alt: "Mohammed Abdul Saif standing in the arched, coffered reading room of the Boston Public Library" },
    lookingFor: "I'm looking for Data Analyst, Business Analyst, Automation and Python roles in Boston or remote across the US.",
    projectsSubtitle: "Tools that catch costly data mistakes, automate slow manual work, and use AI with a human in control.",
    projectsCta: "I'm looking for Data Analyst, Business Analyst, Automation and Python roles in Boston or remote."
  },

  links: {
    email: "mailto:A.SaifMohammed001@umb.edu",
    emailText: "A.SaifMohammed001@umb.edu",
    github: "https://github.com/saiff7",
    linkedin: "https://linkedin.com/in/saifmd7777"
  },

  about: [
    "I'm a <strong>Machine Learning Engineer</strong> and <strong>Mobile App Developer</strong> with a Master's in Information Technology from the University of Massachusetts Boston, with a focus on Neural Networks, Database Applications, User Interface Design, Project Management and Product Development.",
    "I build things that run, not just notebooks: <strong>data platforms</strong> that catch bad records before they reach a report, <strong>AI agents</strong> that investigate problems but need a human to approve, and <strong>automations</strong> that turn days of manual work into seconds. I've also shipped mobile apps to the App Store and worked on the product and UX side of <strong>Rendrl</strong>, an app used in 95+ countries.",
    "Based in <strong>Boston, MA</strong>, I'm passionate about combining cutting-edge AI with beautiful mobile experiences to solve real-world problems and create impactful solutions."
  ],

  education: [
    // From your July 2026 GitHub edit. `alumni: false` keeps a short program out of the JSON-LD "alumniOf" list.
    { degree: "Summer Cohort", school: "Harvard Business School Foundry", date: "June 2026", alumni: false },
    { degree: "MS in Information Technology", school: "University of Massachusetts Boston", date: "May 2026" },
    { degree: "BE in Computer Science", school: "Osmania University, India", date: "June 2023" }
  ],

  coursework: [
    {
      group: "Computer Science &amp; IT",
      courses: [
        "User Interface Design (CS 615)",
        "Database-Backed Websites (CS 637)",
        "Neural Networks (CS 672)",
        "Business Programming (MSIS 615)",
        "Database Management (MSIS 618)",
        "Project &amp; Change Management (MSIS 630)",
        "Business Data Communications (MSIS 614)",
        "Multivariate &amp; Regression Analysis (MSIS 642)",
        "Business Intelligence (MSIS 670)",
        "Machine Learning (MSIS 672)"
      ]
    },
    { group: "Management / Leadership", courses: ["Organizational Analysis &amp; Skills (MBAMGT 650)"] }
  ],

  /*
   * Headline numbers. `value` is either a number, or a function of the data so it
   * can never drift. `suffix` is shown after both the numeral and the number.
   */
  stats: [
    { label: "projects", value: (d) => d.projects.length },
    { label: "app on the App Store", value: (d) => d.projects.filter((p) => p.links.some((l) => l.kind === "appstore")).length },
    { label: "hackathon builds", value: (d) => d.projects.filter((p) => p.category.includes("hackathon")).length },
    { label: "automated tests written", value: 400, suffix: "+" }
  ],

  categories: [
    { id: "all", label: "All Projects" },
    { id: "ai", label: "AI &amp; ML" },
    { id: "data", label: "Data &amp; Automation" },
    { id: "mobile", label: "Apps" },
    { id: "hackathon", label: "Hackathons" }
  ],

  projects: [
    {
      slug: "buildsignal",
      featured: true,
      title: "BuildSignal",
      tagline: "Catches construction work that looks “ready” on the schedule but isn't, by checking it against open questions, late approvals and delayed deliveries.",
      category: ["data", "ai"],
      badge: "Featured",
      cardBadge: "Featured",
      date: "Nov 2026",
      meta: ["Data Integrity", "Synthetic data"],
      metrics: [
        { value: "52", label: "checking rules" },
        { value: "71 / 71", label: "test scenarios pass" },
        { value: "0", label: "false “ready” results" },
        { value: "8", label: "data sources linked" }
      ],
      cardStats: ["<strong>52</strong> rules", "<strong>71/71</strong> tests pass", "<strong>0</strong> false “ready”"],
      problem: "A schedule says what work is planned. Whether it can really start depends on records kept in other tools: an unanswered question (RFI), an approval still pending, a delivery that slipped. When one is missed, nobody notices until the crew shows up.",
      solution: "An app that imports files from 8 kinds of project systems, links every record to the scheduled task it affects, and runs 52 rules to label each task <strong>Ready</strong>, <strong>At Risk</strong>, <strong>Needs Review</strong> or <strong>Blocked</strong>, with the evidence quoted from the original file.",
      results: [
        "Passes all <strong>71 of 71</strong> test scenarios, with <strong>0</strong> tasks wrongly marked ready",
        "A missing record counts as a problem, never a silent pass",
        "Every import and decision is saved in a tamper-proof audit log",
        "Optional local AI explains findings in plain language. The app works fully without it."
      ],
      tech: ["Python", "FastAPI", "SQLAlchemy", "React", "TypeScript", "PostgreSQL / SQLite", "Ollama"],
      cardTech: ["Python", "FastAPI", "React", "SQL"],
      links: [{ kind: "github", label: "View Code", url: "https://github.com/saiff7/buildsignal" }],
      image: { src: "assets/img/projects/buildsignal.webp", width: 1400, height: 875, alt: "BuildSignal overview dashboard showing counts of blocked, at-risk and ready activities and charts of findings by category and company" }
    },
    {
      slug: "payops-sentinel",
      featured: true,
      title: "PayOps Sentinel",
      tagline: "Finds mistakes in payroll retirement contributions and drafts the email to fix them, while a person approves every message before it goes out.",
      category: ["ai", "data"],
      badge: "Featured",
      cardBadge: "AI Agent",
      date: "Nov 2026",
      meta: ["AI Agent", "Runs 100% locally"],
      metrics: [
        { value: "29 / 30", label: "test cases pass" },
        { value: "57% → 89%", label: "AI tool-choice accuracy" },
        { value: "0", label: "security violations" },
        { value: "$0", label: "paid AI APIs" }
      ],
      cardStats: ["<strong>29/30</strong> test cases pass", "<strong>57%→89%</strong> AI accuracy", "<strong>$0</strong> cloud cost"],
      problem: "Every pay period, benefits teams check employers' payroll files against employee enrollments by hand. It's slow, repetitive work, and a wrong amount or a wrong email is costly.",
      solution: "Python checks every row and flags the exact mismatch. An AI agent running on the laptop then investigates each one using 6 read-only tools, and writes a draft message to the employer. A reviewer approves, edits or rejects it. Nothing is ever sent automatically.",
      results: [
        "<strong>29 of 30</strong> evaluation cases pass, including tricky and adversarial ones",
        "Raised the AI's tool-choice accuracy from <strong>57% to 89%</strong> through measured prompt and tool fixes",
        "If the AI fails, the case goes to a human instead of guessing",
        "No cloud and no paid APIs: the model runs locally with Ollama"
      ],
      tech: ["Python", "MCP", "Ollama + Qwen3", "Streamlit", "SQLite", "Pydantic", "pytest"],
      cardTech: ["Python", "MCP", "Ollama", "SQLite"],
      links: [{ kind: "github", label: "View Code", url: "https://github.com/saiff7/payops-sentinel" }],
      image: { src: "assets/img/projects/payops-sentinel.webp", width: 800, height: 538, alt: "PayOps Sentinel exception screen showing a missing contribution, the AI investigation's tool calls, and the human review panel" }
    },
    {
      slug: "robot-workflow-copilot",
      featured: true,
      title: "Robot Workflow Copilot",
      tagline: "Turns plain-English instructions like “pick the blue box from shelf A and retry if it's missing” into robot steps that are checked, tested in simulation and logged before they run.",
      cardTagline: "Turns plain-English instructions like “pick the blue box from shelf A” into robot steps that are checked, simulated and logged before they run.",
      category: ["ai"],
      badge: "Featured",
      cardBadge: "Featured",
      date: "Sep 2026",
      meta: ["Physical AI", "Deployed on Azure"],
      metrics: [
        { value: "46", label: "automated tests pass" },
        { value: "100%", label: "failures have a recovery step" },
        { value: "$0", label: "cost when idle" }
      ],
      cardStats: ["<strong>46</strong> tests pass", "Deployed on <strong>Azure</strong>", "<strong>$0</strong> when idle"],
      problem: "Factory workers describe tasks the way people talk. Robots need exact steps and a plan for every failure. Writing those steps by hand is slow, and one missed failure can stop the line.",
      solution: "Gemini turns the sentence into a step-by-step workflow, with a rule-based backup if the AI fails. A validator refuses any workflow that has a failure with no recovery step. A simulator then runs it and logs every event to a live dashboard.",
      results: [
        "<strong>46</strong> automated tests pass, and none of them need a live AI call",
        "Never crashes on bad AI output: it falls back to the rule-based parser",
        "Deployed on Azure Container Apps with scale-to-zero, so it costs <strong>$0</strong> when nobody is using it"
      ],
      tech: ["Python", "FastAPI", "Pydantic", "Gemini API", "SQLite", "HTMX", "Docker", "Azure"],
      cardTech: ["FastAPI", "Gemini", "Docker", "Azure"],
      links: [{ kind: "github", label: "View Code", url: "https://github.com/saiff7/robot-workflow-copilot" }],
      // demo: "https://robot-workflow-copilot.lemonocean-7e650d54.westus.azurecontainerapps.io/",  // returned 502 — uncomment when it is back up
      image: { src: "assets/img/projects/robot-workflow-copilot.webp", width: 1400, height: 1048, alt: "Robot Workflow Copilot execution trace: an injected object_missing failure routes to a rescan recovery step and the workflow completes" }
    },
    {
      slug: "campus-data-hub",
      featured: true,
      title: "Campus Data Hub",
      tagline: "Keeps a college's admissions and student records in sync, so reports stop repeating duplicate or mismatched student data.",
      category: ["data"],
      badge: "Featured",
      cardBadge: "Data",
      date: "Oct 2026",
      meta: ["SQL Server", "Synthetic data"],
      metrics: [
        { value: "266", label: "automated tests" },
        { value: "18", label: "data-quality rules" },
        { value: "6", label: "reports" },
        { value: "4", label: "scheduled jobs" }
      ],
      cardStats: ["<strong>266</strong> tests", "<strong>18</strong> quality rules", "<strong>4</strong> nightly jobs"],
      problem: "A college's admissions system and its student-records system often disagree about the same student. Every report built on top of them repeats those errors.",
      solution: "A SQL Server platform that loads both systems every night, matches the same student across them, sends unclear matches to an analyst instead of guessing, and builds reports only from the cleaned data.",
      results: [
        "<strong>18</strong> data-quality rules, each with an owner and a severity",
        "<strong>6</strong> reports and <strong>4</strong> SQL Server Agent jobs (nightly, daily, weekly)",
        "<strong>266</strong> automated tests (131 tSQLt + 135 pytest) run in GitHub Actions",
        "<strong>8</strong> access roles with row-level security, plus a Power BI executive dashboard"
      ],
      tech: ["SQL Server 2022", "T-SQL", "SQL Server Agent", "Python", "Power BI", "Docker", "GitHub Actions"],
      cardTech: ["SQL Server", "T-SQL", "Python", "Power BI"],
      links: [{ kind: "github", label: "View Code", url: "https://github.com/saiff7/campus-data-hub" }],
      image: { src: "assets/img/projects/campus-data-hub.webp", width: 1400, height: 781, alt: "Campus Data Hub executive overview page open in Power BI Desktop, showing census and aid KPI cards" }
    },
    {
      slug: "conflict-check",
      featured: true,
      title: "Conflict Check Automation",
      tagline: "Tells a law firm in under a minute whether a new client conflicts with an existing case. This check used to take 3 days of back-and-forth emails.",
      cardTagline: "Tells a law firm in under a minute whether a new client conflicts with an existing case. This check used to take 3 days of emails.",
      category: ["data"],
      badge: "Automation",
      cardBadge: "Automation",
      date: "Mar 2026",
      meta: ["Legal Tech", "Power Platform"],
      metrics: [
        { value: "3 days → &lt;60s", label: "per conflict check" },
        { value: "95%+", label: "faster" },
        { value: "0", label: "manual steps" }
      ],
      cardStats: ["<strong>3 days → &lt;60s</strong>", "<strong>0</strong> manual steps"],
      problem: "Before taking a new case, a law firm must make sure it doesn't conflict with an existing client. This was done by emailing people and waiting, which could take up to 3 days.",
      solution: "An attorney fills in a Power Apps form. Power Automate searches past cases, assigns a risk level (High, Medium or None) and sends an approval card in Microsoft Teams. SharePoint updates on its own, and Power BI tracks every decision.",
      results: [
        "Conflict checks went from <strong>3 days to under 60 seconds</strong>",
        "<strong>100%</strong> of decisions tracked live in a Power BI dashboard",
        "Copilot Studio agent answers questions about requests"
      ],
      tech: ["Power Apps", "Power Automate", "SharePoint", "Microsoft Teams", "Power BI", "Copilot Studio"],
      cardTech: ["Power Automate", "Power Apps", "SharePoint", "Power BI"],
      links: [{ kind: "linkedin", label: "See Demo Post", url: "https://www.linkedin.com/in/saifmd7777/recent-activity/all/" }]
    },
    {
      slug: "aasan-hifz",
      featured: true,
      title: "Aasan Hifz",
      tagline: "A free iPhone app that helps people memorize the Quran by listening, repeating and tracking their progress, without needing a teacher every day.",
      cardTagline: "A free iPhone app that helps people memorize the Quran by listening, repeating and tracking their progress.",
      category: ["mobile"],
      badge: "On the App Store",
      cardBadge: "App Store",
      date: "Jan 2026",
      meta: ["iOS App Store", "Non-profit"],
      metrics: [
        { value: "Live", label: "on the App Store" },
        { value: "4", label: "languages" },
        { value: "$0", label: "free for everyone" }
      ],
      cardStats: ["<strong>Live</strong> on App Store", "<strong>4</strong> languages", "<strong>100%</strong> free"],
      problem: "Memorizing the Quran takes daily listening and repetition. Most learners don't have a teacher to set goals and keep track of what they've learned.",
      solutionLabel: "What We Built",
      solution: "An app with the full Quran and audio recitation, a loop mode to repeat verses, daily goals and progress tracking. Built with a team of 4.",
      results: [
        "Published and live on the Apple App Store",
        "Available in <strong>4</strong> languages: English, Arabic, Urdu and Indonesian",
        "100% free with no ads: built as a non-profit"
      ],
      tech: ["Flutter", "Dart", "Firebase", "iOS"],
      cardTech: ["Flutter", "Dart", "Firebase", "iOS"],
      links: [{ kind: "appstore", label: "View on App Store", url: "https://apps.apple.com/us/app/aasan-hifz/id6757346544" }]
    },
    {
      slug: "real-estate",
      title: "Real Estate Price Prediction",
      tagline: "Estimates a home's price from its listing details, so buyers and agents can spot homes priced too high or too low in seconds instead of hours.",
      category: ["ai"],
      date: "Dec 2025",
      meta: ["Machine Learning"],
      metrics: [
        { value: "2.2M", label: "listings cleaned" },
        { value: "R² 0.84", label: "on 330K unseen homes" },
        { value: "3", label: "models compared" },
        { value: "4", label: "market tiers found" }
      ],
      problem: "Pricing a home by hand means hunting for similar homes and making a judgment call. It takes time and it's often a guess.",
      solution: "Cleaned 2.2 million U.S. listings from Realtor.com, compared Random Forest, XGBoost and LightGBM, tuned the best one, and grouped homes into Budget, Mid-Range, Premium and Luxury tiers.",
      results: [
        "The model explains <strong>84%</strong> of price differences (R² 0.84) on 330K homes it never saw",
        "Found that <strong>bathrooms (38.5%)</strong> and <strong>house size (35.2%)</strong> drive price more than bedrooms",
        "Removed 573K outlier listings so the model learns from clean data",
        "Honest limit: the typical error is about $189K, so it's a screening tool, not an appraisal"
      ],
      tech: ["Python", "scikit-learn", "XGBoost", "LightGBM", "Pandas", "Matplotlib"],
      links: [{ kind: "github", label: "View Code", url: "https://github.com/saiff7/Real-Estate-Price-Prediction-" }],
      image: { src: "assets/img/projects/real-estate.webp", width: 1400, height: 836, alt: "Bar chart of the top 7 feature importances from the Random Forest model, led by bathrooms and house size" }
    },
    {
      slug: "warehouse-perception",
      title: "Warehouse Perception Benchmark",
      tagline: "Measures how well a picking robot's cameras can find items on a warehouse shelf, judge how far away they are, and choose where to grab them.",
      category: ["ai"],
      date: "Sep 2026",
      meta: ["Computer Vision"],
      metrics: [
        { value: "68%", label: "items found, no training data" },
        { value: "15", label: "scene &amp; camera setups" },
        { value: "2", label: "vision bugs fixed" }
      ],
      problem: "A picking robot has to see an item, know how far away it is and pick a good grip. If any step is wrong, the pick fails, and you need a way to measure each step.",
      solution: "A test suite on simulated warehouse scenes. I fixed a camera bug that drew 3D boxes in the wrong place, fixed depth estimates that cut off nearby items, built a detector that needs no training, and ran depth as a live ROS2 node.",
      results: [
        "Found <strong>68%</strong> of items on average across 15 scene and camera setups, with zero training data",
        "Showed why a YOLOv8 model failed with only 45 images, and wrote it up honestly",
        "Each bug fix has a regression test and a written postmortem"
      ],
      tech: ["Python", "OpenCV", "ROS2", "YOLOv8", "NumPy"],
      links: [{ kind: "github", label: "View Code", url: "https://github.com/saiff7/warehouse-perception-benchmark" }],
      image: { src: "assets/img/projects/warehouse-perception.webp", width: 1400, height: 1050, alt: "Simulated warehouse scene from the middle camera with green 3D cuboid wireframes aligned to each object after the projection fix" }
    },
    {
      slug: "last-mile-food",
      title: "Last Mile Food",
      tagline: "Connects leftover food from donors to people nearby who need a meal, before it gets thrown away. No app download needed.",
      category: ["hackathon"],
      badge: "1st in Semifinal",
      date: "Sep 2026",
      meta: ["Hack for Humanity, Hartford", "Built in 6 hours"],
      metrics: [
        { value: "1st", label: "place in semifinal" },
        { value: "4th", label: "place in final" },
        { value: "23", label: "local food programs researched" },
        { value: "2", label: "languages (EN / ES)" }
      ],
      problem: "Good food gets thrown away while people a few blocks away don't know where their next meal is coming from. Pantry schedules are scattered, and many people have limited internet.",
      solutionLabel: "What We Built",
      solution: "Donors post food with photos and allergen info. AI writes alerts in English and Spanish. People find food on a map, or sign up and claim meals by SMS. Food nobody claims is flagged for drop-off at a shelter.",
      tech: ["Web App", "Generative AI", "SMS", "Interactive Maps"],
      links: [{ kind: "linkedin", label: "See Post", url: "https://www.linkedin.com/in/saifmd7777/recent-activity/all/" }]
      // demo: "https://lastmile.cyou",  // was down (530) — uncomment when it is back up
    },
    {
      slug: "video-editing",
      title: "AI Video Editing Agent",
      tagline: "Lets content creators edit video by saying what they want, like “add a fade transition”, instead of clicking through menus for hours.",
      category: ["ai", "hackathon"],
      badge: "Hackathon",
      date: "Feb 2026",
      meta: ["Red Hat × IBM Open Accelerator", "Built in 6 hours"],
      metrics: [
        { value: "6 hrs", label: "idea to working app" },
        { value: "3", label: "layers: UI, agent, tools" },
        { value: "1 sentence", label: "instead of many clicks" }
      ],
      problem: "Creators spend hours clicking sidebars, scrolling for effects and dragging clips onto a timeline, again and again.",
      solutionLabel: "What We Built",
      solution: "An AI agent that understands commands like “change the music to something upbeat” or “split here and delete the second part” and controls CapCut to do it, streaming its progress live.",
      tech: ["React + Vite", "FastAPI", "LangGraph", "Google Gemini", "MCP (FastMCP)", "Python"],
      links: [{ kind: "linkedin", label: "See Demo Post", url: "https://www.linkedin.com/in/saifmd7777/recent-activity/all/" }]
    },
    {
      slug: "boston-safety-map",
      title: "Boston Safety Map",
      tagline: "Shows how safe each Boston neighborhood is on one interactive map, using the city's own crime and traffic-crash data, and you can zoom it with hand gestures.",
      category: ["data", "hackathon"],
      badge: "Hackathon",
      date: "May 2026",
      meta: ["Cursor Boston × PyData"],
      metrics: [
        { value: "262K", label: "crime reports" },
        { value: "42K", label: "crash records" },
        { value: "0–100", label: "safety score per district" }
      ],
      problem: "Boston publishes its crime and crash data, but it sits in huge raw tables that most residents never read.",
      solution: "A tool that pulls the latest open data, scores each police district from 0 to 100 and draws it on a layered map. A webcam tracks your hands so you can zoom without touching the mouse.",
      tech: ["Python", "Pandas", "Folium", "Plotly", "MediaPipe", "OpenCV"],
      links: [{ kind: "github", label: "View Code", url: "https://github.com/saiff7/Boston-Crime-Neighborhood-Safety-Analysis" }]
    }
  ],

  skills: [
    { icon: "flow", title: "Data &amp; Automation", tools: "SQL, SQL Server, PostgreSQL, Power Automate, Power Apps, Power BI, SharePoint" },
    { icon: "shield", title: "AI Agents", tools: "MCP, LangGraph, Ollama, Gemini, function calling, evaluation &amp; guardrails" },
    { icon: "phone", title: "Mobile Development", tools: "Flutter, Dart, iOS, Android" },
    { icon: "brain", title: "Machine Learning &amp; AI", tools: "TensorFlow, PyTorch, Keras, scikit-learn, OpenCV, YOLO, CNN, GAN" },
    { icon: "scroll", title: "NLP &amp; LLMs", tools: "Spacy, Google Generative AI, Meta LLaMA, Hugging Face, Reinforcement Learning" },
    { icon: "server", title: "Backend &amp; Cloud", tools: "FastAPI, SQLAlchemy, Docker, Azure, AWS, Firebase, Supabase, MongoDB, Node.js" },
    { icon: "code", title: "Programming Languages", tools: "Python, Java, Dart, C++, PHP, R, JavaScript" },
    { icon: "window", title: "Web Development", tools: "HTML, CSS, JavaScript, React, Bootstrap, UI/UX Design" },
    { icon: "tools", title: "Developer Tools", tools: "Git, Docker, Linux, CLI, API, Jira, Tableau" },
    { icon: "chart", title: "Data Science", tools: "Pandas, NumPy, Matplotlib, Data Visualization, Statistical Analysis" }
  ],

  experience: [
    {
      role: "Product Design &amp; Growth Contributor (UI/UX)",
      company: "Rendrl",
      companyUrl: "https://apps.apple.com/us/app/rendrl-carousel-collage-maker/id6786072881",
      place: "Remote",
      dates: "Apr 2026 – Present",
      bullets: [
        "Designed the editor and export experience for a carousel and collage app live on Google Play and the App Store",
        "Wrote store listings for photo-dump, travel and outfit creators; the app reached <strong>1,300+ users in 95+ countries</strong> with no paid ads",
        "Shaped the free model: rewarded-ad exports plus optional weekly and annual Premium",
        "Set UX priorities with the developer using GA4 export data"
      ]
    },
    {
      role: "Machine Learning Intern",
      company: "LinuxWorld Informatics Pvt Ltd",
      place: "Remote",
      dates: "Jun 2023 – Aug 2023",
      bullets: [
        "Built and deployed ML classification pipelines in Python with TensorFlow and scikit-learn",
        "Cut data preparation time by about <strong>40%</strong> by automating feature engineering",
        "Applied OpenCV for image processing and object detection"
      ]
    }
  ]
};
