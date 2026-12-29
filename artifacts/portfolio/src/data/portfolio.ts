// =============================================================================
// PORTFOLIO CONTENT — Edit this file to update any section of the site.
//
// Deployment: save → push to GitHub → Vercel auto-deploys to anishkale.dev
// Sections in order: personalInfo → about → education → skills → experience
//                    → projects → publications → certifications → beyondWork → contact
// =============================================================================

export type Project = {
  title: string;
  description: string;
  impact: string; // one-line result, shown on every card
  tech: string[];
  links: {
    github: string | null; // null = repo not public (shows a badge instead)
    demo?: string;
    docs?: string;
  };
  team?: string; // e.g. "Team of 4"
  // Only used by the featured project:
  featured?: boolean;
  stats?: { value: string; label: string }[];
  bullets?: string[];
  // Live uptime line. Leave apiKey empty to hide it.
  // Use ONLY a "monitor-specific" UptimeRobot key here (it starts with "m").
  // Everyone can see this file, so never paste your main account key.
  uptime?: { apiKey: string; statusPage?: string };
};

export type Experience = {
  role: string;
  company: string;
  logo?: string;
  logoAlt: string;
  logoDark: boolean;
  period: string;
  bullets: string[];
  links?: { label: string; url: string }[]; // shown as small buttons under the bullets
};

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  links: { paper?: string; article?: string; doi?: string; citation?: string };
  placeholder?: boolean;
};

export const PORTFOLIO = {

  // ---------------------------------------------------------------------------
  // PERSONAL INFO
  // Drives: Hero section name, title, tagline, social links, resume buttons.
  // Resume links should be Google Drive "Anyone with link" share URLs.
  // ---------------------------------------------------------------------------
  personalInfo: {
    name: "Anish A. Kale",
    title: "AI, Machine Learning & Data Engineer",
    location: "California, USA",
    tagline:
      "Designing and deploying applied machine learning solutions across multimodal search, geospatial analytics, responsible AI, and data-driven decision support.",
    github: "https://github.com/KaleAnish",
    linkedin: "https://www.linkedin.com/in/kaleanish",
    instagram: "https://www.instagram.com/pnq.spotter/",
    email: "akale014@ucr.edu",
    // Update these Google Drive URLs when uploading a new resume version:
    resumeDataML: "https://drive.google.com/drive/folders/1KFO11ExDKDi0CpZFjkRjUWpnAIyjjJ99?usp=drive_link",
    resumeFinConsulting: "https://drive.google.com/drive/folders/1Cb8DaImUwOVRDdIEPg44VOyIum-kl9fH?usp=drive_link",
  },

  // ---------------------------------------------------------------------------
  // ABOUT
  // Array of paragraph strings shown in the About section.
  // Add, remove, or reorder paragraphs freely.
  // ---------------------------------------------------------------------------
  about: [
    "I build ML systems and data pipelines, from retrieval-augmented search to large-scale analytics, that hold up under real-world constraints.",

    "At UC Riverside's Center for Liberatory AI Research (CLAIR), I build privacy-aware data pipelines for large-scale behavioral research with Cornell University. Before that, at Mercedes-Benz India, I worked with SAP ERP, inventory and international claims data across 10+ vehicle models.",

    "I also build end-to-end projects on my own, from data and retrieval through to evaluation, APIs and deployment.",

    "I hold an M.S. in Computational Data Science from UC Riverside and a B.Tech. in Electrical Engineering, with a minor in Financial Engineering, from COEP.",
  ],

  // ---------------------------------------------------------------------------
  // EDUCATION
  // Shown inside the Experience section (03), above work history.
  // Fields: degree, school, period ("MM/YYYY – MM/YYYY")
  // ---------------------------------------------------------------------------
  education: [
    {
      degree: "M.S. Computational Data Science",
      school: "University of California, Riverside",
      period: "09/2024 – 06/2026",
    },
    {
      degree: "B.Tech. Electrical Engineering, Minor in Financial Engineering",
      school: "College of Engineering Pune",
      period: "06/2020 – 05/2024",
    },
  ],

  // ---------------------------------------------------------------------------
  // SKILLS
  // Object where each key is a category heading and value is an array of skills.
  // Add a new category by adding a new key. Skills render as pill badges.
  // ---------------------------------------------------------------------------
  skills: {
    "Programming & Core Frameworks": [
      "Python", "SQL", "C++", "R", "MATLAB", "FastAPI", "React/TypeScript",
      "Pandas", "NumPy", "Data Structures & Algorithms",
    ],
    "AI / ML": [
      "RAG", "Hybrid Retrieval (BM25, RRF)", "Vector Search (FAISS)", "Embeddings",
      "Retrieval Evaluation", "LLM Fine-tuning (LoRA)", "LangGraph", "MCP", "NLP",
      "PyTorch", "Scikit-learn", "Computer Vision", "Reinforcement Learning", "SHAP/LIME",
    ],
    "Tools & Engineering": [
      "Docker", "GitHub Actions CI/CD", "Oracle Cloud", "Cloudflare R2", "LiteLLM",
      "Sentence Transformers", "Apache Spark", "PostGIS", "SAP ERP", "Power BI", "Tableau",
    ],
    "Languages": ["English", "German", "Hindi", "Marathi"],
  },

  // ---------------------------------------------------------------------------
  // EXPERIENCE
  // Array of work experience entries shown in section 03.
  // logo: path relative to /public (e.g. "/logos/company.png")
  // logoDark: set true if the logo image has a dark/opaque background
  //           (wraps it in a dark container so it looks correct on white)
  // bullets: array of achievement strings (keep concise, metric-driven)
  // ---------------------------------------------------------------------------
  experience: [
    {
      role: "Data Scientist, Staff Research Associate",
      company: "UCR Center for Liberatory AI Research (CLAIR)",
      logo: "/logos/ucr.png",
      logoAlt: "University of California, Riverside",
      logoDark: false,
      period: "08/2026 – Present",
      bullets: [
        "Build end-to-end data pipelines linking 100+ GB of Instagram and YouTube data, in a research collaboration with Cornell University",
        "Engineered a 13-stage privacy-preserving data governance protocol using HMAC pseudonymization and on-premise NLP across 10 bilingual themes",
        "Apply causal time-series methods, including interrupted time series and change-point detection, to longitudinal behavioral data",
      ],
    },
    {
      role: "Graduate Student Research Assistant",
      company: "UCR Center for Liberatory AI Research (CLAIR)",
      logo: "/logos/ucr.png",
      logoAlt: "University of California, Riverside",
      logoDark: false,
      period: "01/2026 – 08/2026",
      bullets: [
        "Supported the lab's behavioral research with statistical data analysis",
        "Helped complete the lab's website in Figma Sites and took it live at ucrclair.org",
        "Resolved the domain verification and routing issues blocking the launch (A, CNAME and TXT records on Gandi DNS), then set up uptime monitoring",
      ],
      links: [
        { label: "Visit the CLAIR website", url: "https://ucrclair.org" },
        { label: "My CLAIR profile", url: "https://ucrclair.org/faculty-detail-page/anish-kale-he-him" },
      ],
    },
    {
      role: "Project Trainee",
      company: "Mercedes-Benz India",
      logo: "/logos/mercedes.png",
      logoAlt: "Mercedes-Benz",
      logoDark: true, // mercedes.png has a dark background — keep logoDark: true
      period: "05/2023 – 07/2023",
      bullets: [
        "Streamlined SAP ERP databases and inventory data across 10+ vehicle models, supporting KPI tracking and plant output forecasts",
        "Automated validation and analysis of INR 10 million in international claims using SQL, Excel, Power BI and Tableau",
        "Conducted supplier audits and built KPI dashboards and INCOTERMS documentation, improving component claim traceability by 45%",
      ],
    },
  ] as Experience[],

  // ---------------------------------------------------------------------------
  // PROJECTS
  // Array shown in section 04, in this order: resume projects first, then the rest.
  // To move a project, cut its whole { ... } block and paste it elsewhere.
  // links.github: full GitHub URL, or null if the repo is private
  // tech: array of technology/tool strings shown as badges
  // impact: one-line quantified outcome or key result
  // ---------------------------------------------------------------------------
  projects: [
    {
      title: "FinanceRAG",
      featured: true,
      description: "Ask questions about SEC filings. Get answers you can check.",
      impact: "0.85 MRR@5 and 97.7% Hit@5 across 50 test questions, with a live demo.",
      stats: [
        { value: "2,201", label: "SEC filings" },
        { value: "161K", label: "passages" },
        { value: "0.85", label: "MRR@5" },
        { value: "97.7%", label: "Hit@5" },
      ],
      bullets: [
        "Hybrid RAG over 10-K, 10-Q and 8-K filings from 50 companies, combining FAISS and BM25 with Reciprocal Rank Fusion.",
        "Evaluated TREC-style on 50 questions and 444 blind relevance judgments. Beats BM25 by 13.9% on MRR and ties dense search.",
        "Rejects and retries answers with missing or invalid citations. In testing, all 40 answers had valid citations, and all 7 unanswerable questions were declined.",
        "FastAPI backend in Docker on Oracle Cloud, with a React/TypeScript frontend. GitHub Actions tests, builds and deploys every change, and an MCP server lets AI assistants query it.",
      ],
      tech: ["Python", "FastAPI", "React/TypeScript", "FAISS", "BM25", "LiteLLM", "Docker", "GitHub Actions", "Cloudflare R2", "MCP"],
      links: {
        github: "https://github.com/KaleAnish/FinanceRAG-Analyst",
        demo: "https://financerag.anishkale.dev",
        docs: "https://api.financerag.anishkale.dev/docs",
      },
      uptime: { apiKey: "", statusPage: "" },
    },
    {
      title: "GeoQuery: Natural-Language Geospatial Analytics",
      description:
        "A Streamlit app that turns plain-English questions into PostGIS spatial SQL and shows the answer on an interactive map. Uses LLM orchestration with rule-based fallbacks.",
      impact: "96% query correctness, with 20–80× lower latency through Groq.",
      tech: ["Python", "Streamlit", "PostGIS", "SQL", "Groq"],
      links: { github: "https://github.com/KaleAnish/geoquery-chat-with-the-map-nl2sql" },
    },
    {
      title: "Multimodal Search with LoRA-Tuned CLIP & OOD Detection",
      description:
        "An image-text search engine built on OpenAI's CLIP, with segmentation, LoRA fine-tuning, out-of-distribution detection and FAISS indexing.",
      impact: "~27% Top-1 retrieval precision on Flickr8k and sub-100ms query latency.",
      tech: ["Python", "PyTorch", "CLIP", "LoRA", "FAISS"],
      links: { github: "https://github.com/KaleAnish/clip-multimodal-search-engine" },
    },
    {
      title: "Bias Mitigation in Financial Credit Scoring",
      description:
        "Tested reweighting, massaging, SMOTE and threshold tuning on credit scoring models, with age as the protected attribute.",
      impact:
        "Random Forest reached 90.1% recall while cutting age-based outcome disparity by 23 percentage points.",
      tech: ["Python", "Scikit-learn", "SMOTE", "Random Forest", "SVM"],
      links: { github: null }, // repo is private: set to a URL string when public
    },
    {
      title: "Wildfire Digital Twin",
      team: "Team of 4",
      description:
        "Streams fire events and flags buildings at risk across 11.5M California footprints. I prepared the spatial data, designed the building categorization and built the H3 partitioning.",
      impact: "P95 latency of about 19 seconds for 1,000 simulated fires.",
      tech: ["Kafka", "Spark", "Apache Sedona", "DuckDB", "H3"],
      links: { github: "https://github.com/KaleAnish/geospatial-streaming-wildfire-digital-twin" },
    },
    {
      title: "Low-Light Image Enhancement",
      team: "Team of 3",
      description:
        "A replication of the CVPR 2020 Zero-DCE paper, trained without paired images.",
      impact: "Averaged 27.9 dB PSNR.",
      tech: ["Python", "PyTorch", "Computer Vision"],
      links: { github: "https://github.com/KaleAnish/zero-dce-lowlight-enhancement" },
    },
    {
      title: "RL Trading Strategy",
      description:
        "A portfolio simulator with transaction costs, built to compare learned policies with simple baselines.",
      impact:
        "Compared with buy-and-hold and volatility targeting on Sharpe, Sortino and drawdown.",
      tech: ["Python", "Reinforcement Learning", "Gymnasium"],
      // Repo link to add later: https://github.com/KaleAnish/finance-rl-agentx-newframework
      links: { github: null },
    },
  ] as Project[],

  // ---------------------------------------------------------------------------
  // PUBLICATIONS
  // Array shown in section 05.
  // links: { paper: "URL" } for journal/conference papers
  //        { article: "URL" } for web articles / blog posts
  //        { doi: "URL" } for DOI links (can coexist with paper)
  // ---------------------------------------------------------------------------
  publications: [
    {
      title: "Solar Energy Prognostication: A Machine Learning based Approach",
      authors: "A. Gurjar, A. Kale, P. Randive, R. Basu, R. Kulkarni, et al.",
      venue:
        "IEEE UPCON — 10th IEEE Uttar Pradesh Section International Conference on Electrical, Electronics & Computer Engineering",
      year: "2023",
      links: { paper: "https://ieeexplore.ieee.org/document/10434922", doi: "https://ieeexplore.ieee.org/document/10434922" },
    },
    {
      title: "The Role of Renewable Energy in Africa's Development",
      authors: "Anish A. Kale",
      venue: "BRICS Youth Energy Agency (YEA)",
      year: "2025",
      links: {
        article:
          "https://yeabrics.org/en/commentaries-en/the-role-of-renewable-energy-in-africas-development/",
      },
    },
  ] as Publication[],

  // ---------------------------------------------------------------------------
  // CERTIFICATIONS
  // Array shown in section 06.
  // expiry: set to null if the certification does not expire
  // credentialId: set to null if not applicable
  // link: set to null if there is no verification URL
  // ---------------------------------------------------------------------------
  certifications: [
    {
      title: "Social and Behavioral Research",
      issuer: "CITI Program",
      issued: "03/2026",
      expiry: "03/2029",
      credentialId: "75687925",
      link: null,
    },
    {
      title: "Biomedical Data or Specimens Only Research",
      issuer: "CITI Program",
      issued: "02/2026",
      expiry: "02/2029",
      credentialId: "75537353",
      link: null,
    },
    {
      title: "Certificate in Applied Finance, Treasury & Analytics (CAFTA)",
      issuer: "Ernst & Young (EY)",
      issued: "03/2024",
      expiry: null,
      credentialId: null,
      link: null,
    },
  ],

  // ---------------------------------------------------------------------------
  // BEYOND WORK
  // Section 07. Single description paragraph + Instagram link.
  // ---------------------------------------------------------------------------
  beyondWork: {
    description:
      "I'm a plane spotter. On Instagram, @pnq.spotter, I share aviation photos, flight reviews and airline news from India and the US. My work has been featured by airlines, airports and government officials. Off camera, I'm usually tracking flights or digging through ADS-B data. Fellow aviation nerds, say hi.",
    instagram: "https://www.instagram.com/pnq.spotter/",
  },

  // ---------------------------------------------------------------------------
  // CONTACT
  // tagline: the opportunity / availability statement shown in "Let's Connect".
  // Put \n\n where you want a new paragraph.
  // Update this whenever your job search status or target roles change.
  // ---------------------------------------------------------------------------
  contact: {
    tagline:
      "I am open to opportunities in Data Science, Machine Learning, Applied AI, Forward Deployed Engineering, Software Engineering, Data Analysis, Business Analytics, Business Operations, Geospatial Data Systems and similar allied domains.\n\nI am authorized to work in the United States and open to relocation across the U.S. Always happy to connect with people in ML, GenAI, software and fintech too.",
  },
};
