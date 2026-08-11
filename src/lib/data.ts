export const profile = {
  name: "Rajveer Singh",
  title: "Software Engineer (Backend)",
  location: "India",
  email: "veermarwaha03@gmail.com",
  phone: "+91 8699905050",
  linkedin: "https://www.linkedin.com/in/rajveer-singh-7636b6228/",
  github: "https://github.com/",
  medium: "https://medium.com/@veermarwaha03",
  summary:
    "Backend software engineer building high-scale Go and Django systems at Pocket FM — creator payments, UGC platforms, and workflow automation serving 100,000+ daily active users.",
};

export const experience = [
  {
    role: "Software Engineer (Backend)",
    company: "Pocket FM",
    period: "June 2025 - Present",
    points: [
      "Built UGC Stage, UGC Originals, and ROW Homefeed systems, adding 100,000+ LDAUs and supporting 200+ RPS in production.",
      "Built creator referral rewards serving 5,000+ users, covering reward generation, filtering, payout integration, and writer-facing APIs.",
      "Authored a Go-backed Airflow DAG POC, now adopted by most UGC retention pod DAGs.",
      "Owned org-wide writer payouts for 1+ year as SME, handling payout correctness, reconciliation, production fixes, and cross-team support.",
      "Solo built and delivered a cross-repo automated LLM rejection workflow, reducing LDAU wastage by 30%, spanning 7 repositories owned by different teams.",
      "Hardened writer/payment admin APIs by fixing CSRF, uid spoofing, RBAC, source bypass, and permission gaps.",
      "Evolved Go-based creator payments platform covering payout APIs, Kafka/CDC reward processors, ledgers, referrals, bonuses, contest rewards, and monthly revenue share.",
      "Trained 3 new engineers on payouts, rewards, production debugging, repo ownership, and safe cross-service practices.",
    ],
  },
  {
    role: "Software Engineer (Backend) - Intern",
    company: "Pocket FM",
    period: "Jan 2025 - June 2025",
    points: [
      "Improved Daily Revenue Share calculation performance by 40% through query optimization and parallel processing techniques.",
      "Designed and implemented the Revised Chapter Quality Bonus feature to reward writers based on content quality metrics.",
      "Contributed significantly in fixing existing bugs on the system, stabilizing it, and improving user experience.",
    ],
  },
  {
    role: "Research Intern",
    company: "IIRS (Indian Space Research Organisation)",
    period: "June 2024 - July 2024",
    points: [
      "Developed KPCM Fuzzy Machine Learning models for remote sensing data classification.",
      "Implemented various fuzzy machine learning algorithms and window-based contextual models using Java.",
      "Integrated kernel-based functions to enhance model performance.",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Technology",
    school: "Dr. B R Ambedkar National Institute of Technology, Jalandhar, Punjab",
    period: "December 2021 - June 2025",
    detail: "CGPA: 8.09/10.0",
  },
  {
    degree: "XII (CBSE)",
    school: "A PEE JAY School, Jalandhar",
    period: "March 2020 - July 2021",
    detail: "Percentage: 95.2%",
  },
];

export const projects = [
  {
    name: "Cancer Blog App",
    description:
      "Blog platform built with HTML, CSS, Bootstrap, and Django, enabling cancer patients, survivors, researchers, and doctors to share findings. Postgres-backed.",
    tags: ["Django", "Bootstrap", "PostgreSQL"],
  },
  {
    name: "Brain Tumor Detection using CNN",
    description:
      "Convolutional neural network pipeline detecting tumor-indicative abnormalities in scans, using MobileNetV4 transfer learning at 95.49% accuracy.",
    tags: ["Deep Learning", "CNN", "MobileNetV4"],
  },
  {
    name: "Data Annotator",
    description:
      "Desktop data annotation tool with a tkinter UI, extracting data from Excel worksheets and persisting annotations to MySQL in real time.",
    tags: ["Python", "Tkinter", "MySQL"],
  },
];

export const skills = {
  "Programming Languages": ["Go", "Python", "C++", "Java"],
  "Backend Development": [
    "Django",
    "Django REST Framework",
    "Gin/Echo",
    "REST APIs",
    "Microservices",
    "Worker Services",
  ],
  "Data & Workflow Orchestration": ["Airflow", "Temporal", "Kafka", "CDC Consumers", "Trino"],
  "Databases & Caching": ["MySQL", "GORM", "Redis", "ScyllaDB", "MongoDB"],
  "Cloud & DevOps": ["Kubernetes", "Docker", "AWS S3", "AWS Secrets Manager", "CI/CD", "Production Deployments"],
  "Observability & Reliability": ["Sentry", "Slack Alerts", "Monitoring", "Production Debugging", "Data Reconciliation"],
  "Version Control": ["Git", "GitHub"],
};

export const achievements = [
  "Presented research paper at IC2DST @ NIT Delhi.",
  "Knight at LeetCode (Highest Rating 1912).",
];
