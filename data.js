/* ==========================================================================
   Site content: news, publications, and service.
   Edit this file to update the site. No build step is needed.
   Text fields accept simple HTML such as <b>, <i>, and <a href="...">.
   ========================================================================== */

// Your name exactly as it appears in author lists. It is highlighted on cards.
const ME = "Youngseung Jeon";


/* ---------- News ----------
   date: "YYYY-MM"
   type: a key of NEWS_TYPES (paper, talk, award, milestone, service, ...)
   The site sorts items by date and shows the newest five first.        */

const NEWS = [
  {
    date: "2026-08",
    type: "paper",
    text: '<a href="https://arxiv.org/abs/2607.18564">HALO</a> was accepted to <b>UIST 2026</b>.',
  },
  {
    date: "2026-01",
    type: "paper",
    text: '<a href="https://aclanthology.org/2026.eacl-long.203/">RAGPPI</a> was accepted to the <b>EACL 2026</b> main conference.',
  },
];

// Badge color for each news type. Add a new type by adding a line.
const NEWS_TYPES = {
  paper: "#3a4a9f",
  talk: "#156b65",
  award: "#8a5b10",
  milestone: "#b23a62",
  service: "#4b5a73",
};


/* ---------- Research topics ----------
   name → dot color. This order is the order of the filter chips.
   A chip only appears when at least one paper uses the topic.          */

const TOPICS = {
  "target protein identification": "#1a7f78",
  "molecule optimization": "#3a4a9f",
  "hypothesis generation": "#6b4fb3",
  "human–AI collaboration": "#b23a62",
  "creativity support": "#a8731a",
};


/* ---------- Publications ----------
   Cards are sorted by year (newest first), then by the order below.
   id       short unique name, used for the card's anchor (#pub-halo)
   short    label drawn on the generated thumbnail
   image    optional figure, e.g. "images/pubs/halo.png" (16:9 works best).
            Leave "" to keep the generated thumbnail.
   authors  add * or † after a name for equal contribution ("Jane Doe*")
   award    optional, e.g. "Best Paper Honorable Mention"
   links    any of: paper, arxiv, pdf, code, dataset, video, slides, project, demo   */

const PUBLICATIONS = [
  {
    id: "halo",
    short: "HALO",
    title: "HALO: Interactive Co-abductive Reasoning in Scientific Hypothesis Generation",
    authors: ["Youngseung Jeon", "Kat Limqueco", "JiaSyuan Chang", "Xiang ‘Anthony’ Chen"],
    venue: "UIST 2026",
    year: 2026,
    topics: ["molecule optimization", "hypothesis generation"],
    summary: "A human–AI system for co-abductive reasoning in drug discovery. Medicinal chemists cluster candidate molecules, identify optimization strategies, and combine the strategies into promising molecular hypotheses.",
    image: "",
    links: {
      // paper: "https://doi.org/10.1145/3830398.3830566",  // ACM DL; uncomment once the page is live
      arxiv: "https://arxiv.org/abs/2607.18564",
    },
  },
  {
    id: "ragppi",
    short: "RAGPPI",
    title: "RAGPPI: Retrieval-Augmented Generation Benchmark for Protein–Protein Interactions in Drug Discovery",
    authors: ["Youngseung Jeon", "Ziwen Li", "Thomas Li", "JiaSyuan Chang", "Morteza Ziyadi", "Xiang ‘Anthony’ Chen"],
    venue: "EACL 2026 (Main)",
    year: 2026,
    topics: ["target protein identification"],
    summary: "A benchmark for evaluating retrieval-augmented generation on the biological effects of protein–protein interactions, a key step in drug target identification. Experts annotated a gold set, and an ensemble LLM evaluator built a larger silver set.",
    image: "",
    links: {
      paper: "https://aclanthology.org/2026.eacl-long.203/",
      arxiv: "https://arxiv.org/abs/2505.23823",
      dataset: "https://huggingface.co/datasets/Youngseung/RAGPPI",
    },
  },
  {
    id: "danny",
    short: "DANNY",
    title: "Empowering Medical Data Labeling for Non-Experts with DANNY: Enhancing Accuracy and Mitigating Over-Reliance on AI",
    authors: ["Youngseung Jeon", "Christopher Hwang", "Xiang ‘Anthony’ Chen"],
    venue: "IUI 2025",
    year: 2025,
    topics: ["human–AI collaboration"],
    summary: "A system that helps non-experts label medical data more accurately while reducing over-reliance on AI.",
    image: "",
    links: {
      paper: "https://dl.acm.org/doi/full/10.1145/3708359.3712161",
      code: "https://github.com/SwagMasterDave/DANNY",
    },
  },
  {
    id: "grappi",
    short: "GraPPI",
    title: "GraPPI: A Retrieve-Divide-Solve GraphRAG Framework for Large-scale Protein-protein Interaction Exploration",
    authors: ["Ziwen Li", "Xiang ‘Anthony’ Chen", "Youngseung Jeon"],
    venue: "NAACL 2025 (Findings)",
    year: 2025,
    topics: ["target protein identification"],
    summary: "A retrieve-divide-solve GraphRAG framework for exploring large-scale protein–protein interaction networks.",
    image: "",
    links: {
      paper: "https://aclanthology.org/2025.findings-naacl.201/",
      code: "https://github.com/AaronLi43/GraPPI",
    },
  },
  {
    id: "wheel-design",
    short: "Wheel Design",
    title: "Weaving ML with Human Aesthetic Assessments to Augment Design Space Exploration: An Automotive Wheel Design Case Study",
    authors: ["Youngseung Jeon", "Matthew K. Hong", "Yan-Ying Chen", "Kalani Murakami", "Jonathan Q. Li", "Xiang ‘Anthony’ Chen", "Matthew Klenk"],
    venue: "CHI 2024 (Case Study)",
    year: 2024,
    topics: ["creativity support", "human–AI collaboration"],
    summary: "A case study on combining machine learning with human aesthetic assessments to explore design spaces, applied to automotive wheel design.",
    image: "",
    links: {
      paper: "https://dl.acm.org/doi/full/10.1145/3613905.3637103",
      video: "https://www.youtube.com/watch?v=jopHmVV56iQ",
    },
  },
  {
    id: "fashionq",
    short: "FashionQ",
    title: "FashionQ: An AI-Driven Creativity Support Tool for Facilitating Ideation in Fashion Design",
    authors: ["Youngseung Jeon", "Seungwan Jin", "Patrick C. Shih", "Kyungsik Han"],
    venue: "CHI 2021",
    year: 2021,
    topics: ["creativity support"],
    summary: "An AI-driven creativity support tool that facilitates ideation in fashion design.",
    image: "",
    links: {
      paper: "https://dl.acm.org/doi/10.1145/3411764.3445093",
    },
  },
];


/* ---------- Service, mentoring, and leadership ----------
   The section and its menu item appear once this list has an entry.
   text     role and organization (HTML allowed)
   years    e.g. "2024–2026"
   details  optional sub-bullets                                         */

const SERVICE = [
  // { text: "Reviewer, <i>Conference name</i>", years: "2025–2026" },
  // { text: "Mentor, <i>Program name</i>", years: "2024–", details: ["One line about what you did."] },
];
