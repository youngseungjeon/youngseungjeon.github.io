/* ==========================================================================
   Site content: news, papers, and service.
   Edit this file to update the site. No build step is needed.
   Text fields accept simple HTML such as <b>, <i>, and <a href="...">.
   The research statement lives in index.html, and the research page
   intro lives in research.html.
   ========================================================================== */

// Your name exactly as it appears in author lists. It is highlighted on cards.
// List every spelling you have published under.
const ME = ["Youngseung Jeon", "Youngseung ‘Noah’ Jeon"];


/* ---------- News ----------
   date: "YYYY-MM"
   type: a key of NEWS_TYPES (paper, talk, award, milestone, service, ...)
   The site sorts items by date and shows the newest five first.        */

const NEWS = [
  {
    date: "2026-12",
    type: "paper",
    text: '<a href="https://arxiv.org/abs/2612.39896">PerspectEvolver</a> was accepted to <b>CHI 2027</b>. 👏🎉',
  },
  {
    date: "2026-08",
    type: "paper",
    text: '<a href="https://dl.acm.org/doi/full/10.1145/3830398.3830566">HALO</a> was accepted to <b>UIST 2026</b>. 👏🎉',
  },
  {
    date: "2026-01",
    type: "paper",
    text: '<a href="https://aclanthology.org/2026.eacl-long.203/">RAGPPI</a> was accepted to the <b>EACL 2026</b> main conference. 👏🎉',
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


/* ---------- Fields (분야) ----------
   The homepage groups selected papers under these headings, in this order,
   and the research page filters by them.                                 */

const FIELDS = [
  { id: "hci", name: "HCI", color: "#1a7f78" },
  { id: "ai", name: "AI", color: "#3a4a9f" },
];

/* ---------- Domains (도메인) ----------
   Research page filter and card label.
   icon   a Font Awesome icon name (fontawesome.com/icons, free solid set)
   color  dot color of the topic label on homepage cards                 */

const DOMAINS = [
  { id: "science", name: "science", icon: "fa-flask", color: "#1a7f78" },
  { id: "design", name: "design", icon: "fa-pen-ruler", color: "#7b8394" },
  { id: "politics", name: "politics", icon: "fa-landmark", color: "#7b8394" },
  { id: "user-modeling", name: "user modeling", icon: "fa-user", color: "#7b8394" },
];


/* ---------- Publications ----------
   Every paper appears on the research page (research.html), newest first.
   Papers with selected: true also appear on the homepage, in the order below.

   id        short unique name, used for the card's anchor (#pub-halo)
   short     label drawn on the generated thumbnail
   field     one of the FIELDS ids ("ai" or "hci")
   domain    one of the DOMAINS ids ("science", "design", "politics")
   topic     label on homepage cards, e.g. "drug discovery"
   year      used by the research page's year filter
   image     optional figure, e.g. "images/pubs/halo.png". Leave "" for the generated thumbnail.
   authors   add * after a name for equal contribution ("Jane Doe*")
   award     optional, e.g. "Best Paper Honorable Mention"
   links     any of: paper, arxiv, pdf, code, dataset, video, slides, project, demo, press
   selected  true shows the paper on the homepage
   earlier   true shows a selected paper under "Earlier work" in its homepage group
   hidden    true keeps a paper in this file but off the whole site              */

const PUBLICATIONS = [

  /* ===== AI ===== */
  {
    id: "c-moral",
    short: "C-MORAL",
    title: "C-MORAL: Controllable Multi-Objective Molecular Optimization with Reinforcement Alignment for LLMs",
    authors: ["Rui Gao*", "Youngseung Jeon*", "Swastik Roy", "Morteza Ziyadi", "Xiang ‘Anthony’ Chen"],
    venue: "Preprint",
    year: 2026,
    field: "ai",
    domain: "science",
    topic: "drug discovery",
    summary: "A reinforcement learning post-training framework that aligns LLMs with competing drug-design objectives for controllable multi-objective molecular optimization.",
    image: "images/pubs/c-moral.png",
    links: {
      arxiv: "https://arxiv.org/abs/2604.23061",
    },
    selected: true,
  },
  {
    id: "promise",
    short: "PROMISE",
    title: "PROMISE: Joint Plausibility and Novelty Rewards in Reinforcement Learning for Biomedical Hypothesis Generation",
    authors: ["Youngseung Jeon", "JiaSyuan Chang", "Yihe Marina Xu", "Jiarui Cui", "Rui Gao", "Pranav Narayanan Venkit", "Xiang ‘Anthony’ Chen"],
    venue: "Under review",
    year: 2026,
    field: "ai",
    domain: "science",
    topic: "biomedicine",
    summary: "A reinforcement learning framework that rewards novelty and plausibility jointly to generate promising biomedical hypotheses.",
    image: "images/pubs/promise.png",
    links: {
      // arxiv: "https://arxiv.org/abs/...",  // add once the preprint is posted
    },
    selected: true,
  },
  {
    id: "ragppi",
    short: "RAGPPI",
    title: "RAGPPI: Retrieval-Augmented Generation Benchmark for Protein–Protein Interactions in Drug Discovery",
    authors: ["Youngseung Jeon", "Ziwen Li", "Thomas Li", "JiaSyuan Chang", "Morteza Ziyadi", "Xiang ‘Anthony’ Chen"],
    venue: "EACL 2026 (Main)",
    year: 2026,
    field: "ai",
    domain: "science",
    topic: "drug discovery",
    summary: "A benchmark for evaluating retrieval-augmented generation on the biological effects of protein–protein interactions, a key step in drug target identification.",
    image: "images/pubs/ragppi.png",
    links: {
      paper: "https://aclanthology.org/2026.eacl-long.203/",
      dataset: "https://huggingface.co/datasets/Youngseung/RAGPPI",
      code: "https://github.com/youngseungjeon/RAGPPI",
    },
    selected: true,
  },
  {
    id: "grappi",
    short: "GraPPI",
    title: "GraPPI: A Retrieve-Divide-Solve GraphRAG Framework for Large-scale Protein-protein Interaction Exploration",
    authors: ["Ziwen Li", "Xiang ‘Anthony’ Chen", "Youngseung Jeon"],
    venue: "NAACL 2025 (Findings)",
    year: 2025,
    field: "ai",
    domain: "science",
    topic: "drug discovery",
    summary: "A retrieve-divide-solve GraphRAG framework for exploring large-scale protein–protein interaction networks.",
    image: "images/pubs/grappi.png",
    links: {
      paper: "https://aclanthology.org/2025.findings-naacl.201/",
      code: "https://github.com/AaronLi43/GraPPI",
    },
    selected: true,
  },
  {
    id: "khan",
    short: "KHAN",
    title: "KHAN: Knowledge-Aware Hierarchical Attention Networks for Accurate Political Stance Prediction",
    authors: ["Yunyong Ko", "Seongeun Ryu", "Soeun Han", "Youngseung Jeon", "Jaehoon Kim", "Sohyung Park", "Kyungsik Han", "Hanghang Tong", "Sang-Wook Kim"],
    venue: "WWW 2023",
    year: 2023,
    field: "ai",
    domain: "politics",
    topic: "news",
    summary: "A knowledge-aware hierarchical attention model for political stance prediction.",
    image: "images/pubs/khan.png",
    links: {
      paper: "https://dl.acm.org/doi/abs/10.1145/3543507.3583300",
      code: "https://github.com/yy-ko/khan-www23",
    },
  },
  {
    id: "fancy",
    short: "FANCY",
    title: "FANCY: Human-centered, Deep Learning-based Framework for Fashion Style Analysis",
    authors: ["Youngseung Jeon", "Seungwan Jin", "Kyungsik Han"],
    venue: "WWW 2021",
    year: 2021,
    field: "ai",
    domain: "design",
    topic: "fashion",
    summary: "A human-centered deep learning framework for fashion style analysis.",
    image: "images/pubs/fancy.jpg",
    links: {
      paper: "https://dl.acm.org/doi/abs/10.1145/3442381.3449833",
      video: "https://www.youtube.com/watch?v=tfxmIoDmJnU",
    },
  },
  {
    id: "better-targeting",
    short: "Gender Modeling",
    title: "Better Targeting of Consumers: Modeling Multifactorial Gender and Biological Sex from Instagram Posts",
    authors: ["Youngseung Jeon", "Seung Gon Jeon", "Kyungsik Han"],
    venue: "UMUAI 2020",
    year: 2020,
    field: "ai",
    domain: "user-modeling",
    topic: "user modeling",
    summary: "Predicts gender identity and biological sex from the images, text, and activity in users’ Instagram posts, and shows how the predictions support consumer targeting.",
    image: "images/pubs/better-targeting.png",
    links: {
      paper: "https://link.springer.com/article/10.1007/s11257-020-09260-w",
    },
  },
  {
    id: "photos-dont-have-me",
    short: "Instagram Users",
    title: "Photos Don’t Have Me, But How Do You Know Me? Analyzing and Predicting Users on Instagram",
    authors: ["Kyungsik Han", "Yonggeol Jo", "Youngseung Jeon", "Bogoan Kim", "Junho Song", "Sang-Wook Kim"],
    venue: "UMAP 2018 (Adjunct)",
    year: 2018,
    field: "ai",
    domain: "user-modeling",
    topic: "user modeling",
    summary: "Predicts the gender and age of Instagram users from their activities, the objects in their photos, and their tags.",
    image: "images/pubs/photos-dont-have-me.png",
    links: {
      paper: "https://dl.acm.org/doi/10.1145/3213586.3225232",
    },
  },

  /* ===== HCI ===== */
  {
    id: "perspectevolver",
    short: "PerspectEvolver",
    title: "PerspectEvolver: Sensemaking of Evolving Perspectives in Multi-Agent Deliberation for Research Ideation",
    authors: ["Youngseung ‘Noah’ Jeon", "Kat Limqueco", "Benjamin Garcia", "April Yi Wang", "Xiang ‘Anthony’ Chen"],
    venue: "CHI 2027",
    year: 2027,
    field: "hci",
    domain: "science",
    topic: "science",
    summary: "A multi-agent system in which researchers configure perspectives and develop research hypotheses as the perspectives evolve through deliberation.",
    image: "images/pubs/perspectevolver.png",
    links: { arxiv: "https://arxiv.org/abs/2612.39896" },
    selected: true,
  },
  {
    id: "halo",
    short: "HALO",
    title: "HALO: Interactive Co-abductive Reasoning in Scientific Hypothesis Generation",
    authors: ["Youngseung Jeon", "Kat Limqueco", "JiaSyuan Chang", "Xiang ‘Anthony’ Chen"],
    venue: "UIST 2026",
    year: 2026,
    field: "hci",
    domain: "science",
    topic: "drug discovery",
    summary: "A human–AI system for co-abductive reasoning in drug discovery. Medicinal chemists cluster candidate molecules, identify optimization strategies, and combine the strategies into promising molecular hypotheses.",
    image: "images/pubs/halo.png",
    links: {
      paper: "https://dl.acm.org/doi/full/10.1145/3830398.3830566",
    },
    selected: true,
  },
  {
    id: "danny",
    short: "DANNY",
    title: "Empowering Medical Data Labeling for Non-Experts with DANNY: Enhancing Accuracy and Mitigating Over-Reliance on AI",
    authors: ["Youngseung Jeon", "Christopher Hwang", "Xiang ‘Anthony’ Chen"],
    venue: "IUI 2025",
    year: 2025,
    field: "hci",
    domain: "science",
    topic: "healthcare",
    summary: "A system that helps non-experts label medical data more accurately while reducing over-reliance on AI.",
    image: "images/pubs/danny.jpg",
    links: {
      paper: "https://dl.acm.org/doi/full/10.1145/3708359.3712161",
      code: "https://github.com/SwagMasterDave/DANNY",
    },
    selected: true,
  },
  {
    id: "happier",
    short: "HAPPIER",
    title: "Supporting Medicinal Chemists in Iterative Hypothesis Generation for Drug Target Identification",
    authors: ["Youngseung Jeon", "Christopher Hwang", "Ziwen Li", "Taylor Le Lievre", "Jesus J. Campagna", "Cohn Whitaker", "Varghese John", "Eunice Jun", "Xiang ‘Anthony’ Chen"],
    venue: "Preprint",
    year: 2025,
    field: "hci",
    domain: "science",
    topic: "drug discovery",
    summary: "A system that helps medicinal chemists form and test hypotheses about drug targets by showing several selection factors in one graph and checking AI suggestions against their own expertise.",
    image: "images/pubs/happier.png",
    links: { arxiv: "https://arxiv.org/abs/2512.11105" },
    selected: true,
  },
  {
    id: "wheel-design",
    short: "Wheel Design",
    title: "Weaving ML with Human Aesthetic Assessments to Augment Design Space Exploration: An Automotive Wheel Design Case Study",
    authors: ["Youngseung Jeon", "Matthew K. Hong", "Yan-Ying Chen", "Kalani Murakami", "Jonathan Q. Li", "Xiang ‘Anthony’ Chen", "Matthew Klenk"],
    venue: "CHI 2024 (Case Study)",
    year: 2024,
    field: "hci",
    domain: "design",
    topic: "product design",
    summary: "A case study on combining machine learning with human aesthetic assessments to explore design spaces, applied to automotive wheel design.",
    image: "images/pubs/wheel-design.jpg",
    links: {
      paper: "https://dl.acm.org/doi/full/10.1145/3613905.3637103",
      video: "https://www.youtube.com/watch?v=jopHmVV56iQ",
    },
  },
  {
    id: "hearhere",
    short: "HearHere",
    title: "HearHere: Mitigating Echo Chambers in News Consumption through an AI-based Web System",
    authors: ["Youngseung Jeon", "Jaehoon Kim", "Sohyung Park", "Yunyong Ko", "Seongeun Ryu", "Sang-Wook Kim", "Kyungsik Han"],
    venue: "CSCW 2024",
    year: 2024,
    field: "hci",
    domain: "politics",
    topic: "news",
    summary: "An AI-based web system that mitigates echo chambers in news consumption.",
    image: "images/pubs/hearhere.jpg",
    links: {
      paper: "https://dl.acm.org/doi/abs/10.1145/3637340",
    },
  },
  {
    id: "fashionq",
    short: "FashionQ",
    title: "FashionQ: An AI-Driven Creativity Support Tool for Facilitating Ideation in Fashion Design",
    authors: ["Youngseung Jeon", "Seungwan Jin", "Patrick C. Shih", "Kyungsik Han"],
    venue: "CHI 2021",
    year: 2021,
    field: "hci",
    domain: "design",
    topic: "fashion",
    summary: "An AI-driven creativity support tool that facilitates ideation in fashion design.",
    image: "images/pubs/fashionq.jpg",
    links: {
      paper: "https://dl.acm.org/doi/10.1145/3411764.3445093",
      video: "https://www.youtube.com/watch?v=MZHfGiVachY",
    },
  },
  {
    id: "chamberbreaker",
    short: "ChamberBreaker",
    title: "ChamberBreaker: Mitigating Echo Chamber Effect and Supporting Information Hygiene through a Gamified Inoculation System",
    authors: ["Youngseung Jeon", "Bogoan Kim", "Aiping Xiong", "Dongwon Lee", "Kyungsik Han"],
    venue: "CSCW 2021",
    year: 2021,
    field: "hci",
    domain: "politics",
    topic: "news",
    summary: "A gamified inoculation system that mitigates the echo chamber effect and supports information hygiene.",
    image: "images/pubs/chamberbreaker.png",
    links: {
      paper: "https://dl.acm.org/doi/abs/10.1145/3479859",
      video: "https://www.youtube.com/watch?v=GgWCM7BKAOY",
      press: "https://news.psu.edu/story/672621/2021/10/15/research/new-game-can-help-users-identify-avoid-online-echo-chambers",
    },
  },
  {
    id: "backward-movement",
    short: "VR Movement",
    title: "I Feel More Engaged When I Move!: Deep Learning-based Backward Movement Detection and its Application",
    authors: ["Seungwon Paik", "Youngseung Jeon", "Patrick C. Shih", "Kyungsik Han"],
    venue: "IEEE VR 2021",
    year: 2021,
    field: "hci",
    domain: "user-modeling",
    topic: "virtual reality",
    summary: "A deep learning model detects backward steps from body tracking in VR, and a user study compares model-based movement with controller- and treadmill-based movement.",
    image: "images/pubs/backward-movement.png",
    links: {
      pdf: "https://patshih.luddy.indiana.edu/publications/IEEE_VR_2021.pdf",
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
