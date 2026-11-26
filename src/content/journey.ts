/** Career timeline — sourced from the CV. Ordered oldest → newest. */
export type Milestone = {
  id: string;
  period: string;
  title: string;
  org: string;
  place?: string;
  body: string;
  tags?: string[];
  highlight?: boolean;
};

export const education: Milestone[] = [
  {
    id: "nokia",
    period: "2013 — 2015",
    title: "Mechatronics Technician",
    org: "Fundação Nokia",
    place: "Manaus",
    body: "Robotics, control and automation engineering. Where the habit of thinking in feedback loops began.",
    tags: ["Robotics", "Control systems", "Microcontrollers"],
  },
  {
    id: "ufrn",
    period: "2016 — 2021",
    title: "B.Tech in Information Technology",
    org: "Federal University of Rio Grande do Norte (UFRN)",
    place: "Natal",
    body: "Software foundations, research projects and the first production-grade front-end work.",
    tags: ["Software engineering", "Research"],
    highlight: true,
  },
  {
    id: "rocketseat",
    period: "2020",
    title: "GoStack Bootcamp",
    org: "Rocketseat",
    body: "Full-stack JavaScript: Node.js, React and React Native.",
    tags: ["Node.js", "React"],
  },
  {
    id: "origamid",
    period: "2020",
    title: "Front-end courses",
    org: "Origamid",
    body: "Interface design and front-end fundamentals.",
    tags: ["CSS", "UI"],
  },
  {
    id: "certs",
    period: "Certifications",
    title: "Oracle ONE: Front-End · Angular · Front-end libraries",
    org: "Oracle Next Education & others",
    body: "Plus Problem Solving (Basic) and JavaScript (Basic).",
    tags: ["Angular", "JavaScript"],
  },
];

export const experience: Milestone[] = [
  {
    id: "roffor",
    period: "2013 — 2014",
    title: "Young Apprentice",
    org: "Roffor",
    body: "First professional environment.",
  },
  {
    id: "gimioni",
    period: "2016 — 2018",
    title: "Cashier",
    org: "Gimioni",
    place: "Natal",
    body: "Direct customer service — where I learned to listen to people before solving for them.",
  },
  {
    id: "code-smells",
    period: "2018 — 2019",
    title: "Scientific Initiation · Software testing",
    org: "UFRN",
    place: "Natal",
    body: "Implemented a static analysis tool for automatic detection of code smells.",
    tags: ["Static analysis", "Testing"],
  },
  {
    id: "nefroatlas",
    period: "2018 — 2021",
    title: "Front-end Developer",
    org: "UFRN · NefroAtlas",
    place: "Natal",
    body: "Built the NefroAtlas educational platform for physicians and residents preparing for the nephrology title exam, working directly with Dr. Felipe Guedes.",
    tags: ["Front-end", "EdTech", "Publication"],
  },
  {
    id: "freelance",
    period: "2019",
    title: "Freelance Front-end Developer",
    org: "Independent",
    place: "Natal",
    body: "Websites for a trading-robot company and a profit-sharing business.",
    tags: ["Web", "Design"],
  },
  {
    id: "esig",
    period: "2019 — 2020",
    title: "Front-end Developer (Intern)",
    org: "ESIG Software e Consultoria em TI",
    place: "Natal",
    body: "Angular for web and NativeScript for native mobile applications, with a focus on good programming practices.",
    tags: ["Angular", "NativeScript"],
  },
  {
    id: "imd",
    period: "2020 — 2021",
    title: "Research Fellow · Front-end",
    org: "Instituto Metrópole Digital — UFRN × Intelbras",
    place: "Natal",
    body: "Enhanced the WiseFi corporate network-management solution with new capabilities in cloud computing and IoT.",
    tags: ["IoT", "Cloud", "Front-end"],
  },
  {
    id: "cesar",
    period: "2021 — Present",
    title: "Software Engineer",
    org: "CESAR",
    place: "Remote",
    body: "Improving web applications for clients such as HP, Petrobras, LG and currently Jabil. Writing clean code, building and refining UIs, reviewing team code.",
    tags: ["Angular", "React", "Mendix", "Code review"],
    highlight: true,
  },
];
