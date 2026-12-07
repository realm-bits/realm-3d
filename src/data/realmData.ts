/**
 * REALM (Reasoning Engines and Learning Machines) — BITS Pilani
 * Strongly-typed academic web data store.
 *
 * Generated: 2026-12-07
 * Notes:
 * - All public records are deduplicated and rebranded to REALM (Reasoning Engines and Learning Machines).
 * - Grant amounts and completed projects are intentionally excluded per 2026-12-07 public site policy.
 * - Draft placeholder profiles (member-1, member-2, etc.) are excluded.
 * - New member bios and external links are omitted per 2026-12-07 policy.
 */

// ============================================================================
// Core Types & Interfaces
// ============================================================================

export type ResearchPillarTag =
  | 'Reasoning Engines'
  | 'Synthetic Data & Grounding'
  | 'MLOps & Scalable Systems'
  | 'Multimodal Learning';

export type PersonGroup =
  | 'PI'
  | 'PhD'
  | 'ResearchAssistants'
  | 'Masters'
  | 'Undergraduates'
  | 'Alumni';

export type PublicationType = 'conference' | 'journal' | 'workshop';

export type NewsStatus = 'published' | 'candidate';

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface SocialLinks {
  readonly linkedin?: string;
  readonly googleScholar?: string;
  readonly x?: string;
  readonly github?: string;
}

export interface Collaboration {
  readonly id: string;
  readonly name: string;
  readonly type: 'industry' | 'academic';
  readonly focusAreas?: readonly string[];
  readonly logoPath?: string | null;
}

export interface DemoItem {
  readonly id: string;
  readonly title: string;
  readonly relatedPublicationId: string;
  readonly status: 'placeholder' | 'live';
  readonly demoUrl: string | null;
}

export interface LabMetadata {
  readonly acronym: string;
  readonly name: string;
  readonly fullName: string;
  readonly tagline: string;
  readonly institution: string;
  readonly department: string;
  readonly location: string;
  readonly institutionUrl: string;
  readonly contactEmail: string;
  readonly draftNotice: string;
  readonly socialLinks: SocialLinks;
  readonly navigation: {
    readonly main: readonly NavItem[];
    readonly more: readonly NavItem[];
  };
  readonly collaborations: readonly Collaboration[];
  readonly demos: readonly DemoItem[];
}

export interface ResearchPillar {
  readonly id: string;
  readonly tag: ResearchPillarTag;
  readonly slug: string;
  readonly title: ResearchPillarTag;
  readonly summary: string;
  readonly legacyThemes: readonly string[];
}

export interface Publication {
  readonly id: string;
  readonly title: string;
  readonly authors: readonly string[];
  readonly venue: string;
  readonly venueType: PublicationType;
  readonly year: number | null;
  readonly month?: string;
  readonly pages?: string;
  readonly address?: string;
  readonly doi?: string;
  readonly anthologyId?: string;
  readonly quartile?: 'Q1' | 'Q2' | 'Q3';
  readonly coreRank?: 'A*' | 'A' | 'B' | 'C';
  readonly pillarTag: ResearchPillarTag;
  readonly featured: boolean;
  readonly abstract: string;
  readonly summary?: string;
  readonly pdfUrl: string | null;
  readonly pageUrl?: string | null;
  readonly codeUrl: string | null;
  readonly imagePath?: string | null;
  readonly projectId?: string;
  readonly collaborationId?: string;
  readonly bibtex: string;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly agency: string;
  readonly duration: string;
  readonly status: 'ongoing';
  readonly pillarTag: ResearchPillarTag;
  readonly areas: readonly string[];
  readonly summary: string;
  readonly imagePath: string | null;
}

export interface ExperienceEntry {
  readonly period: string;
  readonly role: string;
  readonly organization: string;
}

export interface AcademicMetrics {
  readonly googleScholarCitations: number;
  readonly googleScholarHIndex: number;
  readonly scopusCitations: number;
  readonly scopusHIndex: number;
  readonly totalPublicationsLabel: string;
  readonly indexedJournals: {
    readonly q1: number;
    readonly q2: number;
    readonly q3: number;
  };
  readonly coreConferences: {
    readonly aStar: number;
    readonly a: number;
    readonly b: number;
    readonly c: number;
  };
}

export interface PersonLinks {
  readonly email?: string;
  readonly googleScholar?: string;
  readonly website?: string;
  readonly github?: string;
  readonly linkedin?: string;
}

export interface Person {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly group: PersonGroup;
  readonly role: string;
  /** Path relative to /public (e.g. 'images/team/name.jpg'); null renders an initials avatar. */
  readonly photoPath: string | null;
  readonly isPlaceholderPhoto: boolean;
  readonly bio?: string;
  readonly interests?: readonly string[];
  readonly links?: PersonLinks;
  readonly experience?: readonly ExperienceEntry[];
  readonly awards?: readonly string[];
  readonly administration?: readonly string[];
  readonly metrics?: AcademicMetrics;
  readonly publicationIds: readonly string[];
}

export type PeopleByGroup = {
  readonly [K in PersonGroup]: readonly Person[];
};

export interface NewsItem {
  readonly id: string;
  readonly date: string;
  readonly title: string;
  readonly summary: string;
  readonly status: NewsStatus;
  readonly relatedPublicationIds?: readonly string[];
}

// ============================================================================
// 1. Lab Metadata & Institutional Details
// ============================================================================

export const labMetadata: LabMetadata = {
  acronym: 'REALM',
  name: 'REALM (Reasoning Engines and Learning Machines)',
  fullName: 'REALM: Reasoning Engines and Learning Machines at BITS Pilani',
  tagline:
    'REALM (Reasoning Engines and Learning Machines) is an artificial intelligence research group at BITS Pilani.',
  institution: 'BITS Pilani',
  department: 'Department of Computer Science and Information Systems (CSIS)',
  location: 'Pilani, Rajasthan, India',
  institutionUrl: 'https://www.bits-pilani.ac.in/',
  contactEmail: 'pratik.narang@pilani.bits-pilani.ac.in',
  draftNotice: 'Presentation draft — selected content awaits faculty confirmation.',
  socialLinks: {},
  navigation: {
    main: [
      { label: 'Research', href: '#research' },
      { label: 'Projects', href: '#projects' },
      { label: 'Publications', href: '#publications' },
      { label: 'People', href: '#people' },
      { label: 'News', href: '#news' },
    ],
    more: [
      { label: 'Collaborations', href: '#collaborations' },
      { label: 'Join Us', href: '#join' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  collaborations: [
    {
      id: 'birdeye-ai-lab',
      name: 'BirdEye AI Lab',
      type: 'industry',
      focusAreas: [
        'Enterprise feedback analytics',
        'Suggestion mining',
        'Cost-efficient LLM inference',
        'Actionable business recommendations',
      ],
      logoPath: null,
    },
    {
      id: 'nus',
      name: 'National University of Singapore (NUS)',
      type: 'academic',
      logoPath: null,
    },
    {
      id: 'uic',
      name: 'University of Illinois Chicago (UIC)',
      type: 'academic',
      logoPath: null,
    },
    {
      id: 'ibm',
      name: 'IBM',
      type: 'industry',
      logoPath: null,
    },
    {
      id: 'nvidia',
      name: 'NVIDIA',
      type: 'industry',
      logoPath: null,
    },
  ],
  demos: [
    {
      id: 'demo-praxis-suggestion-mining',
      title: 'Suggestion Mining Demo',
      relatedPublicationId: 'praxis-2026',
      status: 'placeholder',
      demoUrl: null,
    },
    {
      id: 'demo-cost-aware-triage',
      title: 'Cost-Aware Triage Demo',
      relatedPublicationId: 'certified-cost-optimal-triage-2026',
      status: 'placeholder',
      demoUrl: null,
    },
    {
      id: 'demo-reviewsense',
      title: 'ReviewSense Demo',
      relatedPublicationId: 'reviewsense-2026',
      status: 'placeholder',
      demoUrl: null,
    },
  ],
};

// ============================================================================
// 2. Research Pillars (4 Core Tracks)
// ============================================================================

export const researchPillars: readonly ResearchPillar[] = [
  {
    id: 'reasoning-engines',
    tag: 'Reasoning Engines',
    slug: 'reasoning-engines',
    title: 'Reasoning Engines',
    summary:
      'Language understanding, multi-agent evolutionary meta-solvers, LLM-assisted decision support, and contextual reasoning for enterprise feedback and information integrity.',
    legacyThemes: ['Natural-Language Processing', 'Enterprise Feedback Analytics'],
  },
  {
    id: 'synthetic-data-grounding',
    tag: 'Synthetic Data & Grounding',
    slug: 'synthetic-data-grounding',
    title: 'Synthetic Data & Grounding',
    summary:
      'Large-scale benchmark construction, pragmatic-form bias evaluation, synthetic tabular and generative modeling, and fairness alignment grounded in real-world datasets.',
    legacyThemes: ['Enterprise Feedback Analytics', 'Trustworthy And Cost-Efficient AI'],
  },
  {
    id: 'mlops-scalable-systems',
    tag: 'MLOps & Scalable Systems',
    slug: 'mlops-scalable-systems',
    title: 'MLOps & Scalable Systems',
    summary:
      'Certified cost-optimal LLM routing, hybrid supervised-LLM production pipelines, federated lightweight intrusion detection, and real-time resource-optimized AI deployment.',
    legacyThemes: ['Trustworthy And Cost-Efficient AI', 'Cybersecurity', 'AI For Healthcare'],
  },
  {
    id: 'multimodal-learning',
    tag: 'Multimodal Learning',
    slug: 'multimodal-learning',
    title: 'Multimodal Learning',
    summary:
      'Visual intelligence, hyperspectral domain mapping, audio-text spectro-lyrical embeddings, visual question answering, and aerial/low-visibility scene restoration.',
    legacyThemes: ['Computer Vision', 'AI For Healthcare'],
  },
];

// ============================================================================
// 3. Publications (Deduplicated & Rebranded)
// ============================================================================

export const publications: readonly Publication[] = [
  // --- Featured Lab Publications ---
  {
    id: 'praxis-2026',
    title: 'PRAXIS: A 68-Industry Benchmark for Pragmatic-Form Bias in Suggestion Mining',
    authors: [
      'Aniket Upadhyay',
      'Aakash Trivedi',
      'Sparsh Bajoria',
      'Shreyanshu Ranjan',
      'Dhruv Kumar',
      'Pratik Narang',
    ],
    venue: 'Findings of the Association for Computational Linguistics: EMNLP 2026',
    venueType: 'conference',
    year: 2026,
    month: 'October',
    pages: '15566–15586',
    address: 'Budapest, Hungary',
    doi: '10.18653/2026.findings-emnlp.741',
    anthologyId: '2026.findings-emnlp.741',
    pillarTag: 'Synthetic Data & Grounding',
    featured: true,
    abstract:
      'Suggestion mining is not a binary task: models handle different pragmatic forms of a suggestion (direct, optative, interrogative, conditional) unevenly. This paper introduces PRAXIS, an English consumer-review benchmark with an LLM-labelled silver corpus of 174,860 reviews across 68 industries and a human-labelled gold set of 15,000 examples. Instruction-tuned LLMs beat encoders on binary macro-F1, while RoBERTa-large leads on conditional-form recall, and a QLoRA-tuned Qwen2.5-7B recovers that recall. The benchmark is presented as a measurement instrument rather than a leaderboard.',
    summary:
      'PRAXIS studies how suggestions are expressed through diverse pragmatic forms and introduces a benchmark spanning 68 industries to evaluate and reduce pragmatic-form bias in suggestion-mining systems.',
    pdfUrl: 'https://aclanthology.org/2026.findings-emnlp.741.pdf',
    pageUrl: 'https://aclanthology.org/2026.findings-emnlp.741/',
    codeUrl: null,
    imagePath: null,
    projectId: 'sentiment-business-recommendations-llms',
    collaborationId: 'birdeye-ai-lab',
    bibtex: `@inproceedings{upadhyay-etal-2026-praxis,
    title = "{PRAXIS}: A 68-Industry Benchmark for Pragmatic-Form Bias in Suggestion Mining",
    author = "Upadhyay, Aniket  and
      Trivedi, Aakash  and
      Bajoria, Sparsh  and
      Ranjan, Shreyanshu  and
      Kumar, Dhruv  and
      Narang, Pratik",
    editor = "Lee, Hung-Yi  and
      Dev, Sunipa  and
      Li, Jessy  and
      Elliott, Desmond",
    booktitle = "Findings of the Association for Computational Linguistics: EMNLP 2026",
    month = oct,
    year = "2026",
    address = "Budapest, Hungary",
    publisher = "Association for Computational Linguistics",
    url = "https://aclanthology.org/2026.findings-emnlp.741/",
    doi = "10.18653/2026.findings-emnlp.741",
    pages = "15566--15586",
    ISBN = "979-8-89176-462-0"
}`,
  },
  {
    id: 'certified-cost-optimal-triage-2026',
    title: 'Certified Cost-Optimal Triage for Suggestion Detection in Reviews',
    authors: ['Aniket Upadhyay', 'Aakash Trivedi', 'Dhruv Kumar', 'Pratik Narang'],
    venue:
      'Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing: Industry Track',
    venueType: 'conference',
    year: 2026,
    month: 'October',
    pages: '4196–4211',
    address: 'Budapest, Hungary',
    doi: '10.18653/2026.emnlp-industry.248',
    anthologyId: '2026.emnlp-industry.248',
    pillarTag: 'MLOps & Scalable Systems',
    featured: true,
    abstract:
      'Production review pipelines must choose between sending every item to a costly LLM and trusting a cheap classifier whose error is uncontrolled. This paper introduces a certified triage layer where a calibration step identifies where the classifier may act alone while keeping error below an operator-set target alpha, escalating the remainder. On a gold set of 14,995 reviews across 68 industry categories, it handles 74–93% of the stream automatically at certified error for alpha in {2, 4, 5, 10}%. Cost-sensitive training lowers the certifiable error floor to 0.39%. Across 13 open-weight LLMs (20B–675B), 11 detect suggestions less accurately than the fine-tuned 435M encoder, and the best LLM oracle still errs 21.5% of the time on the deferred slice.',
    summary:
      'This work introduces a certified triage framework for routing review text efficiently, reducing LLM inference costs while maintaining high precision in actionable suggestion detection.',
    pdfUrl: 'https://aclanthology.org/2026.emnlp-industry.248.pdf',
    pageUrl: 'https://aclanthology.org/2026.emnlp-industry.248/',
    codeUrl: null,
    imagePath: null,
    projectId: 'sentiment-business-recommendations-llms',
    collaborationId: 'birdeye-ai-lab',
    bibtex: `@inproceedings{upadhyay-etal-2026-certified,
    title = "Certified Cost-Optimal Triage for Suggestion Detection in Reviews",
    author = "Upadhyay, Aniket  and
      Trivedi, Aakash  and
      Kumar, Dhruv  and
      Narang, Pratik",
    editor = "Atanasova, Pepa  and
      Haffari, Gholamreza  and
      Wang, Minghan",
    booktitle = "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing: Industry Track",
    month = oct,
    year = "2026",
    address = "Budapest, Hungary",
    publisher = "Association for Computational Linguistics",
    url = "https://aclanthology.org/2026.emnlp-industry.248/",
    doi = "10.18653/2026.emnlp-industry.248",
    pages = "4196--4211",
    ISBN = "979-8-89176-460-6"
}`,
  },
  {
    id: 'reviewsense-2026',
    title: 'ReviewSense: Transforming Customer Review Dynamics into Actionable Business Insights',
    authors: [
      'Siddhartha Krothapalli',
      'Kartikey Bhandari',
      'Tridib Das',
      'Praveen Kumar',
      'Naveen S.',
      'Pratik Narang',
    ],
    venue: 'Pacific Rim International Conference on Artificial Intelligence (PRICAI 2026)',
    venueType: 'conference',
    year: 2026,
    pillarTag: 'Reasoning Engines',
    featured: true,
    abstract:
      'ReviewSense combines clustering, LLM adaptation, and expert evaluation to convert unstructured customer reviews into targeted, business-facing recommendations.',
    summary:
      'ReviewSense combines clustering, LLM adaptation and expert evaluation to convert unstructured customer reviews into targeted, business-facing recommendations.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    imagePath: null,
    projectId: 'sentiment-business-recommendations-llms',
    collaborationId: 'birdeye-ai-lab',
    bibtex: `@inproceedings{krothapalli-etal-2026-reviewsense,
    title = "{ReviewSense}: Transforming Customer Review Dynamics into Actionable Business Insights",
    author = "Krothapalli, Siddhartha and Bhandari, Kartikey and Das, Tridib and Kumar, Praveen and S., Naveen and Narang, Pratik",
    booktitle = "Proceedings of the Pacific Rim International Conference on Artificial Intelligence (PRICAI)",
    year = "2026"
}`,
  },

  // --- Recent Lab-Member Publications ---
  {
    id: 'hybrid-supervised-llm-suggestion-mining-2026',
    title:
      'A Hybrid Supervised-LLM Pipeline for Actionable Suggestion Mining in Unstructured Customer Reviews',
    authors: ['Aakash Trivedi', 'Aniket Upadhyay', 'Pratik Narang', 'Dhruv Kumar', 'Praveen Kumar'],
    venue:
      'Proceedings of the European Chapter of the Association for Computational Linguistics (EACL 2026): Industry Track',
    venueType: 'conference',
    year: 2026,
    pages: '823–836',
    coreRank: 'A',
    pillarTag: 'MLOps & Scalable Systems',
    featured: false,
    abstract:
      'Presents a hybrid supervised and large language model pipeline designed for scalable, actionable suggestion mining from unstructured customer reviews.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    projectId: 'sentiment-business-recommendations-llms',
    collaborationId: 'birdeye-ai-lab',
    bibtex: `@inproceedings{trivedi-etal-2026-hybrid,
    title = "A Hybrid Supervised-{LLM} Pipeline for Actionable Suggestion Mining in Unstructured Customer Reviews",
    author = "Trivedi, Aakash and Upadhyay, Aniket and Narang, Pratik and Kumar, Dhruv and Kumar, Praveen",
    booktitle = "Proceedings of the European Chapter of the Association for Computational Linguistics (EACL): Industry Track",
    volume = "5",
    pages = "823--836",
    year = "2026"
}`,
  },
  {
    id: 'gems-tmlr-2026',
    title:
      'Generative Evolutionary Meta-Solver (GEMS): Scalable Surrogate-Free Multi-Agent Reinforcement Learning',
    authors: [
      'Alakh Sharma',
      'Gaurish Trivedi',
      'Kartikey Singh Bhandari',
      'Yash Sinha',
      'Dhruv Kumar',
      'Pratik Narang',
      'Jagat Sesh Challa',
    ],
    venue: 'Transactions on Machine Learning Research (TMLR)',
    venueType: 'journal',
    year: 2026,
    quartile: 'Q2',
    pillarTag: 'Reasoning Engines',
    featured: false,
    abstract:
      'Introduces the Generative Evolutionary Meta-Solver (GEMS) for scalable, surrogate-free multi-agent reinforcement learning.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{sharma-etal-2026-gems,
    title = "Generative Evolutionary Meta-Solver ({GEMS}): Scalable Surrogate-Free Multi-Agent Reinforcement Learning",
    author = "Sharma, Alakh and Trivedi, Gaurish and Bhandari, Kartikey Singh and Sinha, Yash and Kumar, Dhruv and Narang, Pratik and Challa, Jagat Sesh",
    journal = "Transactions on Machine Learning Research (TMLR)",
    year = "2026"
}`,
  },

  // --- PI Publication Record: Indexed Journals ---
  {
    id: 'fast-ids',
    title:
      'FAST-IDS: A Fast Two-Stage Intrusion Detection System with Hybrid Compression for Real-Time Threat Detection in Connected and Autonomous Vehicles',
    authors: ['Devika S', 'Vishnu Hari', 'Pratik Narang', 'Tejasvi Alladi', 'Vinay Chamola'],
    venue: 'Indexed Journal (Venue Pending Confirmation)',
    venueType: 'journal',
    year: null,
    pillarTag: 'MLOps & Scalable Systems',
    featured: false,
    abstract:
      'Proposes a fast two-stage intrusion detection system using hybrid compression for real-time threat detection in connected and autonomous vehicles.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{devika-fast-ids,
    title = "{FAST-IDS}: A Fast Two-Stage Intrusion Detection System with Hybrid Compression for Real-Time Threat Detection in Connected and Autonomous Vehicles",
    author = "S, Devika and Hari, Vishnu and Narang, Pratik and Alladi, Tejasvi and Chamola, Vinay",
    journal = "TBD",
    year = "TBD"
}`,
  },
  {
    id: 'fedlitecan-2026',
    title:
      'FedLiTeCAN: A federated lightweight transformer for fast and robust CAN bus intrusion detection',
    authors: ['Devika S', 'Pratik Narang', 'Tejasvi Alladi'],
    venue: 'Ad Hoc Networks',
    venueType: 'journal',
    year: 2026,
    pages: '104279',
    quartile: 'Q1',
    pillarTag: 'MLOps & Scalable Systems',
    featured: false,
    abstract:
      'Introduces a federated lightweight transformer architecture for fast and robust Controller Area Network (CAN) bus intrusion detection.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{devika-etal-2026-fedlitecan,
    title = "{FedLiTeCAN}: A federated lightweight transformer for fast and robust {CAN} bus intrusion detection",
    author = "S, Devika and Narang, Pratik and Alladi, Tejasvi",
    journal = "Ad Hoc Networks",
    volume = "190",
    pages = "104279",
    year = "2026"
}`,
  },
  {
    id: 'fedsecureformer-2026',
    title:
      'FedSecureFormer: A Fast, Federated and Secure Transformer Framework for Lightweight Intrusion Detection in Connected and Autonomous Vehicles',
    authors: ['Devika Sathyan', 'Vishnu Hari', 'Pratik Narang', 'Tejasvi Alladi', 'F. Richard Yu'],
    venue: 'IEEE Transactions on Vehicular Technology (IEEE TVT)',
    venueType: 'journal',
    year: 2026,
    quartile: 'Q1',
    pillarTag: 'MLOps & Scalable Systems',
    featured: false,
    abstract:
      'Presents a fast, federated, and secure transformer framework for lightweight intrusion detection in connected and autonomous vehicles.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{sathyan-etal-2026-fedsecureformer,
    title = "{FedSecureFormer}: A Fast, Federated and Secure Transformer Framework for Lightweight Intrusion Detection in Connected and Autonomous Vehicles",
    author = "Sathyan, Devika and Hari, Vishnu and Narang, Pratik and Alladi, Tejasvi and Yu, F. Richard",
    journal = "IEEE Transactions on Vehicular Technology",
    year = "2026"
}`,
  },
  {
    id: 'affectsrnet-2026',
    title: 'AffectSRNet: Facial Emotion-Aware Super-Resolution Network',
    authors: ['Syed Sameen Ahmad Rizvi', 'Soham Kumar', 'Aryan Seth', 'Pratik Narang'],
    venue: 'Cognitive Computation',
    venueType: 'journal',
    year: 2026,
    pages: '51',
    quartile: 'Q1',
    pillarTag: 'Multimodal Learning',
    featured: false,
    abstract:
      'Introduces AffectSRNet, a facial emotion-aware super-resolution network preserving affective cues during image upscaling.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{rizvi-etal-2026-affectsrnet,
    title = "{AffectSRNet}: Facial Emotion-Aware Super-Resolution Network",
    author = "Rizvi, Syed Sameen Ahmad and Kumar, Soham and Seth, Aryan and Narang, Pratik",
    journal = "Cognitive Computation",
    volume = "18",
    pages = "51",
    year = "2026"
}`,
  },
  {
    id: 'infer-plus-plus-2024',
    title: 'InFER++: Real-World Indian Facial Expression Dataset',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'IEEE Open Journal of the Computer Society (IEEE OJ-CS)',
    venueType: 'journal',
    year: 2024,
    pages: '406–417',
    doi: '10.1109/OJCS.2024.3443511',
    quartile: 'Q1',
    pillarTag: 'Synthetic Data & Grounding',
    featured: false,
    abstract:
      'Introduces InFER++, a real-world Indian facial expression dataset designed to improve demographic representation and grounding in affective computing.',
    pdfUrl: null,
    pageUrl: 'https://doi.org/10.1109/OJCS.2024.3443511',
    codeUrl: null,
    bibtex: `@article{narang-etal-2024-inferpp,
    title = "{InFER++}: Real-World Indian Facial Expression Dataset",
    author = "Narang, Pratik and others",
    journal = "IEEE Open Journal of the Computer Society",
    volume = "5",
    pages = "406--417",
    year = "2024",
    doi = "10.1109/OJCS.2024.3443511"
}`,
  },
  {
    id: 'slem-music-genres-2024',
    title:
      'Classification and study of music genres with multimodal Spectro-Lyrical Embeddings for Music (SLEM)',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'Multimedia Tools and Applications (MTAP)',
    venueType: 'journal',
    year: 2024,
    pages: '1–21',
    doi: '10.1007/s11042-024-19160-5',
    quartile: 'Q1',
    pillarTag: 'Multimodal Learning',
    featured: false,
    abstract:
      'Investigates music genre classification using multimodal Spectro-Lyrical Embeddings for Music (SLEM) combining audio spectrograms and lyrical representations.',
    pdfUrl: null,
    pageUrl: 'https://doi.org/10.1007/s11042-024-19160-5',
    codeUrl: null,
    bibtex: `@article{narang-etal-2024-slem,
    title = "Classification and study of music genres with multimodal Spectro-Lyrical Embeddings for Music ({SLEM})",
    author = "Narang, Pratik and others",
    journal = "Multimedia Tools and Applications",
    volume = "84",
    pages = "1--21",
    year = "2024",
    doi = "10.1007/s11042-024-19160-5"
}`,
  },
  {
    id: 'vadgan-2024',
    title:
      'VADGAN: An Unsupervised GAN Framework for Enhanced Anomaly Detection in Connected and Autonomous Vehicles',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'IEEE Transactions on Vehicular Technology (IEEE TVT)',
    venueType: 'journal',
    year: 2024,
    pages: '12458–12467',
    doi: '10.1109/TVT.2024.3388591',
    quartile: 'Q1',
    pillarTag: 'Synthetic Data & Grounding',
    featured: false,
    abstract:
      'Proposes VADGAN, an unsupervised generative adversarial network framework for enhanced anomaly detection in connected and autonomous vehicles.',
    pdfUrl: null,
    pageUrl: 'https://doi.org/10.1109/TVT.2024.3388591',
    codeUrl: null,
    bibtex: `@article{narang-etal-2024-vadgan,
    title = "{VADGAN}: An Unsupervised {GAN} Framework for Enhanced Anomaly Detection in Connected and Autonomous Vehicles",
    author = "Narang, Pratik and others",
    journal = "IEEE Transactions on Vehicular Technology",
    volume = "73",
    pages = "12458--12467",
    year = "2024",
    doi = "10.1109/TVT.2024.3388591"
}`,
  },
  {
    id: 'agd-net-2024',
    title: 'AGD-Net: Attention-Guided Dense Inception U-Net for Single-Image Dehazing',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'Cognitive Computation',
    venueType: 'journal',
    year: 2024,
    pages: '788–801',
    quartile: 'Q1',
    pillarTag: 'Multimodal Learning',
    featured: false,
    abstract:
      'Presents AGD-Net, an attention-guided dense inception U-Net architecture for single-image dehazing.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2024-agdnet,
    title = "{AGD-Net}: Attention-Guided Dense Inception {U-Net} for Single-Image Dehazing",
    author = "Narang, Pratik and others",
    journal = "Cognitive Computation",
    volume = "16",
    pages = "788--801",
    year = "2024"
}`,
  },
  {
    id: 'vqa-wheat-rust-2024',
    title:
      'Integrating deep learning for visual question answering in Agricultural Disease Diagnostics: Case Study of Wheat Rust',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'Scientific Reports',
    venueType: 'journal',
    year: 2024,
    pages: '28203',
    quartile: 'Q1',
    pillarTag: 'Multimodal Learning',
    featured: false,
    abstract:
      'Integrates deep learning for visual question answering in agricultural disease diagnostics with a case study on wheat rust.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2024-wheat-rust-vqa,
    title = "Integrating deep learning for visual question answering in Agricultural Disease Diagnostics: Case Study of Wheat Rust",
    author = "Narang, Pratik and others",
    journal = "Scientific Reports",
    volume = "14",
    number = "1",
    pages = "28203",
    year = "2024"
}`,
  },
  {
    id: 'ai-remote-monitoring-covid19-2023',
    title: 'AI-enabled remote monitoring of vital signs for COVID-19: methods, prospects and challenges',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'Computing',
    venueType: 'journal',
    year: 2023,
    pages: '1–27',
    quartile: 'Q2',
    pillarTag: 'MLOps & Scalable Systems',
    featured: false,
    abstract:
      'Surveys AI-enabled remote monitoring of vital signs for COVID-19, examining methods, prospects, and deployment challenges.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2023-remote-monitoring,
    title = "{AI}-enabled remote monitoring of vital signs for {COVID-19}: methods, prospects and challenges",
    author = "Narang, Pratik and others",
    journal = "Computing",
    volume = "105",
    pages = "1--27",
    year = "2023"
}`,
  },
  {
    id: 'universal-metric-synthetic-tabular-2022',
    title: 'A universal metric for robust evaluation of synthetic tabular data',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'IEEE Transactions on Artificial Intelligence (IEEE TAI)',
    venueType: 'journal',
    year: 2022,
    pages: '300–309',
    quartile: 'Q1',
    pillarTag: 'Synthetic Data & Grounding',
    featured: false,
    abstract:
      'Proposes a universal evaluation metric for robustly assessing the quality and fidelity of synthetic tabular data.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2022-synthetic-tabular,
    title = "A universal metric for robust evaluation of synthetic tabular data",
    author = "Narang, Pratik and others",
    journal = "IEEE Transactions on Artificial Intelligence",
    volume = "5",
    pages = "300--309",
    year = "2022"
}`,
  },
  {
    id: 'generalized-fake-news-detection-2022',
    title:
      'Understanding the use and abuse of social media: Generalized fake news detection with a multichannel deep neural network',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'IEEE Transactions on Computational Social Systems (IEEE TCSS)',
    venueType: 'journal',
    year: 2022,
    quartile: 'Q1',
    pillarTag: 'Reasoning Engines',
    featured: false,
    abstract:
      'Investigates generalized fake news detection on social media using a multichannel deep neural network architecture.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2022-multichannel-fakenews,
    title = "Understanding the use and abuse of social media: Generalized fake news detection with a multichannel deep neural network",
    author = "Narang, Pratik and others",
    journal = "IEEE Transactions on Computational Social Systems",
    year = "2022"
}`,
  },
  {
    id: 'low-light-uav-enhancement-2022',
    title: 'Low-light image enhancement for UAVs with multi-feature fusion deep neural networks',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'IEEE Geoscience and Remote Sensing Letters (IEEE GRSL)',
    venueType: 'journal',
    year: 2022,
    pages: '1–5',
    quartile: 'Q1',
    pillarTag: 'Multimodal Learning',
    featured: false,
    abstract:
      'Presents a multi-feature fusion deep neural network for low-light image enhancement in unmanned aerial vehicles (UAVs).',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2022-uav-lowlight,
    title = "Low-light image enhancement for {UAV}s with multi-feature fusion deep neural networks",
    author = "Narang, Pratik and others",
    journal = "IEEE Geoscience and Remote Sensing Letters",
    volume = "19",
    pages = "1--5",
    year = "2022"
}`,
  },
  {
    id: 'dronesegnet-2022',
    title: 'DroneSegNet: robust aerial semantic segmentation for UAV-based IoT applications',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'IEEE Transactions on Vehicular Technology (IEEE TVT)',
    venueType: 'journal',
    year: 2022,
    pages: '4277–4286',
    quartile: 'Q1',
    pillarTag: 'Multimodal Learning',
    featured: false,
    abstract:
      'Introduces DroneSegNet for robust aerial semantic segmentation in UAV-based Internet of Things applications.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2022-dronesegnet,
    title = "{DroneSegNet}: robust aerial semantic segmentation for {UAV}-based {IoT} applications",
    author = "Narang, Pratik and others",
    journal = "IEEE Transactions on Vehicular Technology",
    volume = "71",
    pages = "4277--4286",
    year = "2022"
}`,
  },
  {
    id: 'aenet-2022',
    title:
      'AENeT: an attention-enabled neural architecture for fake news detection using contextual features',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'Neural Computing and Applications',
    venueType: 'journal',
    year: 2022,
    pages: '771–782',
    quartile: 'Q1',
    pillarTag: 'Reasoning Engines',
    featured: false,
    abstract:
      'Proposes AENeT, an attention-enabled neural architecture leveraging contextual features for fake news detection.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2022-aenet,
    title = "{AENeT}: an attention-enabled neural architecture for fake news detection using contextual features",
    author = "Narang, Pratik and others",
    journal = "Neural Computing and Applications",
    volume = "34",
    pages = "771--782",
    year = "2022"
}`,
  },
  {
    id: 'fakebert-2021',
    title: 'FakeBERT: Fake news detection in social media with a BERT-based deep learning approach',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'Multimedia Tools and Applications (MTAP)',
    venueType: 'journal',
    year: 2021,
    pages: '1–24',
    quartile: 'Q1',
    pillarTag: 'Reasoning Engines',
    featured: false,
    abstract:
      'Introduces FakeBERT, a BERT-based deep learning framework for detecting fake news across social media platforms.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2021-fakebert,
    title = "{FakeBERT}: Fake news detection in social media with a {BERT}-based deep learning approach",
    author = "Narang, Pratik and others",
    journal = "Multimedia Tools and Applications",
    volume = "80",
    pages = "1--24",
    year = "2021"
}`,
  },
  {
    id: 'reviewnet-2020',
    title:
      'ReViewNet: A fast and resource optimized network for enabling safe autonomous driving in hazy weather conditions',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'IEEE Transactions on Intelligent Transportation Systems (IEEE T-ITS)',
    venueType: 'journal',
    year: 2020,
    pages: '4256–4266',
    quartile: 'Q1',
    pillarTag: 'MLOps & Scalable Systems',
    featured: false,
    abstract:
      'Presents ReViewNet, a fast and resource-optimized neural network enabling safe autonomous driving under hazy weather conditions.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2020-reviewnet,
    title = "{ReViewNet}: A fast and resource optimized network for enabling safe autonomous driving in hazy weather conditions",
    author = "Narang, Pratik and others",
    journal = "IEEE Transactions on Intelligent Transportation Systems",
    volume = "22",
    pages = "4256--4266",
    year = "2020"
}`,
  },
  {
    id: 'drone-surveillance-disaster-2020',
    title: 'Drone-surveillance for search and rescue in natural disaster',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'Computer Communications',
    venueType: 'journal',
    year: 2020,
    pages: '1–10',
    quartile: 'Q1',
    pillarTag: 'MLOps & Scalable Systems',
    featured: false,
    abstract:
      'Examines drone-based surveillance systems and communication architectures for search and rescue operations in natural disasters.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@article{narang-etal-2020-drone-surveillance,
    title = "Drone-surveillance for search and rescue in natural disaster",
    author = "Narang, Pratik and others",
    journal = "Computer Communications",
    volume = "156",
    pages = "1--10",
    year = "2020"
}`,
  },

  // --- PI Publication Record: CORE-Ranked Conferences ---
  {
    id: 'exposing-deepfakes-hyperspectral-2026',
    title: 'Exposing DeepFakes via Hyperspectral Domain Mapping (Student Abstract)',
    authors: ['Aditya Mehta', 'Swarnim Chaudhary', 'Pratik Narang', 'Jagat Sesh Challa'],
    venue: 'AAAI Conference on Artificial Intelligence (AAAI 2026)',
    venueType: 'conference',
    year: 2026,
    coreRank: 'A*',
    pillarTag: 'Multimodal Learning',
    featured: false,
    abstract:
      'Explores hyperspectral domain mapping as a representation for detecting manipulated deepfake media.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{mehta-etal-2026-deepfakes,
    title = "Exposing {DeepFakes} via Hyperspectral Domain Mapping (Student Abstract)",
    author = "Mehta, Aditya and Chaudhary, Swarnim and Narang, Pratik and Challa, Jagat Sesh",
    booktitle = "Proceedings of the AAAI Conference on Artificial Intelligence",
    year = "2026"
}`,
  },
  {
    id: 'ldfacenet-2024',
    title: 'LDFaceNet: Latent Diffusion-Based Network for High-Fidelity Deepfake Generation',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'International Conference on Pattern Recognition (ICPR 2024)',
    venueType: 'conference',
    year: 2024,
    coreRank: 'B',
    pillarTag: 'Synthetic Data & Grounding',
    featured: false,
    abstract:
      'Presents LDFaceNet, a latent diffusion-based network for high-fidelity synthetic facial media generation.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2024-ldfacenet,
    title = "{LDFaceNet}: Latent Diffusion-Based Network for High-Fidelity Deepfake Generation",
    author = "Narang, Pratik and others",
    booktitle = "Proceedings of the International Conference on Pattern Recognition (ICPR)",
    year = "2024"
}`,
  },
  {
    id: 'balancing-scales-fer-2024',
    title:
      'Balancing the Scales: Enhancing Fairness in Facial Emotion Recognition with Latent Alignment',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'International Conference on Pattern Recognition (ICPR 2024)',
    venueType: 'conference',
    year: 2024,
    coreRank: 'B',
    pillarTag: 'Synthetic Data & Grounding',
    featured: false,
    abstract:
      'Enhances fairness in facial emotion recognition through latent space alignment across demographic groups.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2024-balancing-scales,
    title = "Balancing the Scales: Enhancing Fairness in Facial Emotion Recognition with Latent Alignment",
    author = "Narang, Pratik and others",
    booktitle = "Proceedings of the International Conference on Pattern Recognition (ICPR)",
    year = "2024"
}`,
  },
  {
    id: 'fair-fer-2024',
    title:
      'FAIR-FER: A Latent Alignment Approach for Mitigating Bias in Facial Expression Recognition (Student Abstract)',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'AAAI Conference on Artificial Intelligence (AAAI 2024)',
    venueType: 'conference',
    year: 2024,
    coreRank: 'A*',
    pillarTag: 'Synthetic Data & Grounding',
    featured: false,
    abstract:
      'Introduces FAIR-FER, a latent alignment approach for mitigating demographic bias in facial expression recognition.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2024-fair-fer,
    title = "{FAIR-FER}: A Latent Alignment Approach for Mitigating Bias in Facial Expression Recognition (Student Abstract)",
    author = "Narang, Pratik and others",
    booktitle = "Proceedings of the AAAI Conference on Artificial Intelligence",
    year = "2024"
}`,
  },
  {
    id: 'lvrnet-2023',
    title:
      'LVRNet: Lightweight Image Restoration for Aerial Images Under Low Visibility (Student Abstract)',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'AAAI Conference on Artificial Intelligence (AAAI 2023)',
    venueType: 'conference',
    year: 2023,
    coreRank: 'A*',
    pillarTag: 'MLOps & Scalable Systems',
    featured: false,
    abstract:
      'Proposes LVRNet, a lightweight neural network for restoring aerial imagery captured under low-visibility conditions.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2023-lvrnet,
    title = "{LVRNet}: Lightweight Image Restoration for Aerial Images Under Low Visibility (Student Abstract)",
    author = "Narang, Pratik and others",
    booktitle = "Proceedings of the AAAI Conference on Artificial Intelligence",
    year = "2023"
}`,
  },
  {
    id: 'uav-road-enhancement-percom-2023',
    title:
      'Fast and lightweight UAV-based road image enhancement under multiple Low-Visibility conditions',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'IEEE PerCom Workshops 2023',
    venueType: 'workshop',
    year: 2023,
    pillarTag: 'MLOps & Scalable Systems',
    featured: false,
    abstract:
      'Presents a fast, lightweight UAV-based road image enhancement method for diverse low-visibility environments.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2023-percom-uav,
    title = "Fast and lightweight {UAV}-based road image enhancement under multiple Low-Visibility conditions",
    author = "Narang, Pratik and others",
    booktitle = "IEEE International Conference on Pervasive Computing and Communications Workshops (PerCom Workshops)",
    year = "2023"
}`,
  },
  {
    id: 'hyperspectral-aerial-dehazing-wacv-2021',
    title: 'Domain-Aware Unsupervised Hyperspectral Reconstruction for Aerial Image Dehazing',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'IEEE/CVF Winter Conference on Applications of Computer Vision (WACV 2021)',
    venueType: 'conference',
    year: 2021,
    coreRank: 'A',
    pillarTag: 'Multimodal Learning',
    featured: false,
    abstract:
      'Proposes a domain-aware unsupervised hyperspectral reconstruction method for aerial image dehazing.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2021-wacv-dehazing,
    title = "Domain-Aware Unsupervised Hyperspectral Reconstruction for Aerial Image Dehazing",
    author = "Narang, Pratik and others",
    booktitle = "Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)",
    year = "2021"
}`,
  },
  {
    id: 'visual-quality-hyperspectral-aaai-2021',
    title: 'Learning to Enhance Visual Quality via Hyperspectral Domain Mapping (Student Abstract)',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'AAAI Conference on Artificial Intelligence (AAAI 2021)',
    venueType: 'conference',
    year: 2021,
    coreRank: 'A*',
    pillarTag: 'Multimodal Learning',
    featured: false,
    abstract:
      'Explores learning-based visual quality enhancement by mapping RGB imagery into the hyperspectral domain.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2021-aaai-hyperspectral,
    title = "Learning to Enhance Visual Quality via Hyperspectral Domain Mapping (Student Abstract)",
    author = "Narang, Pratik and others",
    booktitle = "Proceedings of the AAAI Conference on Artificial Intelligence",
    year = "2021"
}`,
  },
  {
    id: 'aerial-instance-segmentation-dark-aaai-2021',
    title:
      'Improving aerial instance segmentation in the dark with self-supervised low light enhancement (Student Abstract)',
    authors: ['Pratik Narang', 'et al.'],
    venue: 'AAAI Conference on Artificial Intelligence (AAAI 2021)',
    venueType: 'conference',
    year: 2021,
    coreRank: 'A*',
    pillarTag: 'Multimodal Learning',
    featured: false,
    abstract:
      'Improves aerial instance segmentation in dark conditions using self-supervised low-light image enhancement.',
    pdfUrl: null,
    pageUrl: null,
    codeUrl: null,
    bibtex: `@inproceedings{narang-etal-2021-aaai-aerial-seg,
    title = "Improving aerial instance segmentation in the dark with self-supervised low light enhancement (Student Abstract)",
    author = "Narang, Pratik and others",
    booktitle = "Proceedings of the AAAI Conference on Artificial Intelligence",
    year = "2021"
}`,
  },
];

// ============================================================================
// 4. Ongoing Projects (Public Site View — No Grant Amounts)
// ============================================================================

export const projects: readonly Project[] = [
  {
    id: 'ai-ml-investigation-conviction-rate',
    title:
      'Leveraging Artificial Intelligence and Machine Learning for Effective Investigation and Improvement of Conviction Rate',
    agency: 'Gujarat Police, Government of Gujarat',
    duration: 'April 2026–March 2027',
    status: 'ongoing',
    pillarTag: 'Reasoning Engines',
    areas: ['cybersecurity'],
    summary: 'Draft placeholder — detailed public description requires faculty confirmation.',
    imagePath: null,
  },
  {
    id: 'resilient-iot-federated-learning-generative-ai-security-agents',
    title: 'Toward Resilient IoT: Federated Learning with Generative AI Security Agents',
    agency: 'ANRF',
    duration: 'April 2026–March 2029',
    status: 'ongoing',
    pillarTag: 'MLOps & Scalable Systems',
    areas: ['cybersecurity', 'trustworthy-cost-efficient-ai'],
    summary: 'Draft placeholder — detailed public description requires faculty confirmation.',
    imagePath: null,
  },
  {
    id: 'sentiment-business-recommendations-llms',
    title: 'Sentiment-based Business Recommendations using Large Language Models',
    agency: 'BirdEye',
    duration: 'March 2024–March 2027',
    status: 'ongoing',
    pillarTag: 'Reasoning Engines',
    areas: ['enterprise-feedback-analytics', 'natural-language-processing'],
    summary: 'Draft placeholder — detailed public description requires faculty confirmation.',
    imagePath: null,
  },
];

// ============================================================================
// 5. People (Grouped by PI, PhD, ResearchAssistants, Masters, Undergraduates, Alumni)
// ============================================================================

export const people: PeopleByGroup = {
  PI: [
    {
      id: 'pratik-narang',
      slug: 'pratik-narang',
      name: 'Prof. Pratik Narang',
      group: 'PI',
      role: 'Associate Professor, Department of CSIS, BITS Pilani · IEEE Senior Member',
      photoPath: 'images/team/pratik-narang.jpg',
      isPlaceholderPhoto: false,
      bio: 'Prof. Pratik Narang (Ph.D.) is a Senior Member of IEEE and an Associate Professor in the Department of CSIS at BITS Pilani, Rajasthan, India. His research focuses on building systems using Artificial Intelligence and Machine Learning for improving existing technologies in Cybersecurity, Computer Vision, and Healthcare. He has executed multiple Sponsored R&D projects (funded by Govt. of India and Industrial organizations) in Applied Deep Learning and Artificial Intelligence, and collaborates with leading universities (NUS, UIC, etc.) and industrial organizations (IBM, NVIDIA, Birdeye, etc.).',
      interests: [
        'Artificial intelligence',
        'Machine learning',
        'Cybersecurity',
        'Computer vision',
        'Healthcare',
      ],
      links: {
        email: 'pratik.narang@pilani.bits-pilani.ac.in',
        googleScholar: 'https://scholar.google.com/citations?hl=en&user=YyCGRO8AAAAJ',
      },
      experience: [
        { period: '2023–present', role: 'Associate Professor', organization: 'BITS Pilani' },
        { period: '2018–2023', role: 'Assistant Professor', organization: 'BITS Pilani' },
        {
          period: '2017–2018',
          role: 'Assistant Professor',
          organization: 'Bennett University, U.P.',
        },
        {
          period: '2016',
          role: 'Postdoctoral Researcher',
          organization: 'National University of Singapore',
        },
        {
          period: '2014',
          role: 'Visiting Researcher',
          organization: 'New York University Abu Dhabi',
        },
      ],
      awards: [
        "Vice-Chancellor's Award (2024), BITS Pilani, for a highly cited research paper in the last 5 years",
        'NVIDIA Academic GPU Grant (Aug 2018), for research in AI and Cybersecurity (one Titan Xp GPU)',
      ],
      administration: [
        'Convener, AI Strategy Development Committee (Institute-wide), May 2025 onwards',
        'Member, Departmental Research Committee, Dept. of CSIS, Sep 2024 onwards',
        'Member, Departmental Committee on Academics, Dept. of CSIS, Sep 2022–2024',
        'Nucleus Member, Sponsored Research and Consultancy Division, July 2020–June 2022',
        'Faculty Advisor, Google Developer Student Club',
        'Campus Facilitator and Certified Trainer, Google Cloud Readiness Program',
      ],
      metrics: {
        googleScholarCitations: 6729,
        googleScholarHIndex: 29,
        scopusCitations: 3364,
        scopusHIndex: 25,
        totalPublicationsLabel: '50+ publications',
        indexedJournals: { q1: 25, q2: 5, q3: 2 },
        coreConferences: { aStar: 6, a: 2, b: 5, c: 2 },
      },
      publicationIds: [
        'praxis-2026',
        'certified-cost-optimal-triage-2026',
        'reviewsense-2026',
        'hybrid-supervised-llm-suggestion-mining-2026',
        'gems-tmlr-2026',
        'fast-ids',
        'fedlitecan-2026',
        'fedsecureformer-2026',
        'affectsrnet-2026',
        'infer-plus-plus-2024',
        'slem-music-genres-2024',
        'vadgan-2024',
        'agd-net-2024',
        'vqa-wheat-rust-2024',
        'ai-remote-monitoring-covid19-2023',
        'universal-metric-synthetic-tabular-2022',
        'generalized-fake-news-detection-2022',
        'low-light-uav-enhancement-2022',
        'dronesegnet-2022',
        'aenet-2022',
        'fakebert-2021',
        'reviewnet-2020',
        'drone-surveillance-disaster-2020',
        'exposing-deepfakes-hyperspectral-2026',
        'ldfacenet-2024',
        'balancing-scales-fer-2024',
        'fair-fer-2024',
        'lvrnet-2023',
        'uav-road-enhancement-percom-2023',
        'hyperspectral-aerial-dehazing-wacv-2021',
        'visual-quality-hyperspectral-aaai-2021',
        'aerial-instance-segmentation-dark-aaai-2021',
      ],
    },
  ],
  PhD: [
    {
      id: 'kartikey-bhandari',
      slug: 'kartikey-bhandari',
      name: 'Kartikey Bhandari',
      group: 'PhD',
      role: 'PhD Student',
      photoPath: null,
      isPlaceholderPhoto: true,
      publicationIds: ['reviewsense-2026', 'gems-tmlr-2026'],
    },
    {
      id: 'aniket-upadhyay',
      slug: 'aniket-upadhyay',
      name: 'Aniket Upadhyay',
      group: 'PhD',
      role: 'PhD Student',
      photoPath: null,
      isPlaceholderPhoto: true,
      publicationIds: [
        'praxis-2026',
        'certified-cost-optimal-triage-2026',
        'hybrid-supervised-llm-suggestion-mining-2026',
      ],
    },
  ],
  ResearchAssistants: [
    {
      id: 'archit-agrawal',
      slug: 'archit-agrawal',
      name: 'Archit Agrawal',
      group: 'ResearchAssistants',
      role: 'Research Assistant',
      photoPath: 'images/team/archit.jpeg',
      isPlaceholderPhoto: false,
      publicationIds: [],
    },
    {
      id: 'aakash-trivedi',
      slug: 'aakash-trivedi',
      name: 'Aakash Trivedi',
      group: 'ResearchAssistants',
      role: 'Research Assistant',
      photoPath: 'images/team/aakash.jpeg',
      isPlaceholderPhoto: false,
      publicationIds: [
        'praxis-2026',
        'certified-cost-optimal-triage-2026',
        'hybrid-supervised-llm-suggestion-mining-2026',
      ],
    },
  ],
  Masters: [],
  Undergraduates: [],
  Alumni: [],
};

// ============================================================================
// 6. News & Announcements
// ============================================================================

export const news: readonly NewsItem[] = [
  {
    id: 'birdeye-papers-emnlp-pricai-2026',
    date: '2026-08-26',
    title: 'Three papers from the BirdEye AI Lab accepted at EMNLP and PRICAI 2026',
    summary:
      'The papers address pragmatic-form bias in suggestion mining, cost-efficient LLM processing, and the transformation of customer reviews into actionable business recommendations.',
    status: 'published',
    relatedPublicationIds: [
      'praxis-2026',
      'certified-cost-optimal-triage-2026',
      'reviewsense-2026',
    ],
  },
  {
    id: 'emnlp-2026-anthology-published',
    date: '2026-10',
    title: 'PRAXIS and Certified Cost-Optimal Triage published in the ACL Anthology (EMNLP 2026)',
    summary:
      'Both EMNLP 2026 papers from REALM (Reasoning Engines and Learning Machines) are now published in the ACL Anthology with DOIs (Budapest, October 2026).',
    status: 'candidate',
    relatedPublicationIds: ['praxis-2026', 'certified-cost-optimal-triage-2026'],
  },
  {
    id: 'eacl-2026-industry-track-acceptance',
    date: '2026',
    title: 'Paper accepted at EACL 2026 Industry Track on hybrid supervised-LLM suggestion mining',
    summary:
      'Aakash Trivedi, Aniket Upadhyay, Prof. Pratik Narang, Dhruv Kumar, and Praveen Kumar published a hybrid supervised-LLM pipeline for actionable suggestion mining in unstructured customer reviews.',
    status: 'candidate',
    relatedPublicationIds: ['hybrid-supervised-llm-suggestion-mining-2026'],
  },
  {
    id: 'gems-tmlr-2026-acceptance',
    date: '2026',
    title: 'GEMS accepted in Transactions on Machine Learning Research (TMLR 2026)',
    summary:
      'Generative Evolutionary Meta-Solver (GEMS) for scalable surrogate-free multi-agent reinforcement learning has been accepted in TMLR 2026.',
    status: 'candidate',
    relatedPublicationIds: ['gems-tmlr-2026'],
  },
  {
    id: 'aaai-2026-hyperspectral-deepfake',
    date: '2026',
    title: 'Student abstract on hyperspectral deepfake detection accepted at AAAI 2026',
    summary:
      'Exposing DeepFakes via Hyperspectral Domain Mapping by Aditya Mehta, Swarnim Chaudhary, Prof. Pratik Narang, and Jagat Sesh Challa was accepted at AAAI 2026.',
    status: 'candidate',
    relatedPublicationIds: ['exposing-deepfakes-hyperspectral-2026'],
  },
  {
    id: 'ai-strategy-committee-convener-2025',
    date: '2025-05',
    title: 'Prof. Pratik Narang appointed Convener of the Institute-wide AI Strategy Development Committee',
    summary:
      'Prof. Pratik Narang has been appointed Convener of the AI Strategy Development Committee at BITS Pilani starting May 2025.',
    status: 'candidate',
  },
];