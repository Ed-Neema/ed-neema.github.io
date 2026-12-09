// Everything about you that is not a post, paper or question lives here.
// Edit the text directly; the pages pick it up on the next build.

export const profile = {
  name: "Ednah Neema Akoth",
  shortName: "Ednah Akoth",
  role: "Research assistant, Carnegie Mellon University Africa",
  place: "Kigali, Rwanda",
  email: "ednahakoth21@gmail.com",
  links: {
    github: "https://github.com/Ed-Neema",
    linkedin: "https://www.linkedin.com/in/ednah-akoth-7515a0207/",
  },
  // One sentence for the top of the home page.
  tagline:
    "I study the ways language models go wrong that their scores miss, and how to keep them within what we actually asked of them.",
  // A few short paragraphs for the home page.
  bio: [
    "Benchmarks tell us how often a model gets the answer right. They say much less about the mistakes that matter most when models act on our behalf: the coding agent that fixes the bug and also rewrites a file nobody mentioned, or the translation that reads well but quietly changes a dose.",
    "My work is about finding those errors and holding models back from them. For agents, that means monitoring what they do while they work and stopping actions the task never called for. For medical language technology, it means measures that notice when meaning has changed, not just when words have.",
  ],
  interests: ["Agent safety", "Runtime monitoring", "LLM evaluation", "Medical NLP", "Machine translation", "AI and software engineering"],
};

export type Project = {
  title: string;
  area: string;
  years: string;
  problem: string;
  approach: string;
  status?: string;
  links?: { label: string; href: string }[];
};

// What you are working on now. The home page shows these first.
export const currentProjects: Project[] = [
  {
    title: "A runtime monitor for unreasonable agent actions",
    area: "Agent safety",
    years: "2025 to now",
    problem:
      "Coding agents are judged on whether the tests pass. But a patch can pass and still reach far past the task: editing code the fix did not need, leaving scripts behind, touching configuration. Across 70 published agent systems, 42% of patches that passed still did at least one of these.",
    approach:
      "I am building a monitor that sits between the agent and its tools. The agent first states what it intends to change; every action is then checked against that statement and the task. I am also testing where simple constraints, such as limiting which files an edit may name, stop being enough and judgement about the task is needed.",
    status: "First results written up; monitor experiments running.",
    links: [{ label: "Read the first results", href: "/writing/beyond-the-fix/" }],
  },
  {
    title: "Catching clinical errors in machine translation",
    area: "Medical NLP",
    years: "2026 to now",
    problem:
      "A medical translation can score well on standard metrics and still carry an error a patient cannot afford: a wrong drug, a changed dose, a dropped negation. Overall scores barely move when this happens, so the degradation goes unnoticed.",
    approach:
      "I am working on reducing these errors and on a metric that detects when a medical translation has degraded in ways that change clinical meaning, rather than in wording alone.",
    status: "In progress.",
  },
];

// Earlier and related work.
export const pastProjects: Project[] = [
  {
    title: "BantuMed",
    area: "Medical NLP",
    years: "2026",
    problem:
      "Speech models can mishear a medication name or a dose while their overall error rate barely changes.",
    approach:
      "A medical speech dataset in Kinyarwanda, Swahili, Kirundi and Luganda, built from simulated clinician and patient consultations, that separates overall accuracy from errors that change clinical meaning.",
  },
  {
    title: "Does retrieval help LLMs diagnose?",
    area: "Medical NLP",
    years: "2026",
    problem: "Retrieval is often added to medical question answering on the assumption that it helps.",
    approach:
      "A controlled comparison of five retrieval setups on 60 MedQA cardiology questions. Hybrid retrieval gave the largest gain, single methods often hurt, and the reranker mainly guarded against bad retrievals. The differences were not significant at this sample size.",
    links: [{ label: "Read the report", href: "https://drive.google.com/file/d/1j5AnAswtlGLkLndNqXd56vwvSivkVSa7/view?usp=sharing" }],
  },
];

export type Role = { when: string; title: string; org: string; points: string[] };

export const experience: Role[] = [
  {
    when: "Aug 2025 to now",
    title: "LLM Engineering Research Assistant",
    org: "Carnegie Mellon University Africa, Kigali",
    points: [
      "Coauthored a reporting framework for medical harms linked to LLM advice, combining a harm taxonomy, a privacy aware data architecture and a legal analysis; submitted to Nature.",
      "Studying when tool using agents act beyond their task, and building runtime controls that keep their actions in scope.",
      "Developing BantuMed, a multilingual African medical speech dataset that identifies clinically consequential transcription errors.",
    ],
  },
  {
    when: "Jun to Aug 2025",
    title: "Software Engineering Research Assistant",
    org: "Carnegie Mellon University Africa, Kigali",
    points: [
      "Designed and built a digital agriculture platform with pest and disease diagnosis, treatment recommendations, a chatbot and soil lab requests.",
      "Built AI features in Python and FastAPI across microservices, and a data lake streaming changes through Kafka into S3 with Delta Lake.",
    ],
  },
  {
    when: "Jan to May 2025",
    title: "Graduate Teaching Assistant, Data Structures and Algorithms",
    org: "Carnegie Mellon University Africa, Kigali",
    points: [
      "Led C++ recitations and coding labs; average assignment scores rose 15%.",
      "Held weekly office hours for 15 to 20 students and designed sessions from assignment results.",
    ],
  },
  {
    when: "Mar to Oct 2024",
    title: "Full Stack Engineer",
    org: "Kayko, Kigali",
    points: [
      "Led a team of three building a React and NestJS dashboard for monitoring user consumption.",
      "Built an inventory platform for small businesses used by more than 2,000 people.",
    ],
  },
];

export const education: Role[] = [
  {
    when: "2024 to 2026",
    title: "MS in Information Technology",
    org: "Carnegie Mellon University Africa, Kigali",
    points: ["Natural language processing, LLM applications, AI for engineers, human centered software, research methods."],
  },
  {
    when: "2021 to 2024",
    title: "BSc in Computer Science, valedictorian",
    org: "African Leadership University, Kigali",
    points: ["Software engineering, cloud computing, user experience research, mobile development."],
  },
];
