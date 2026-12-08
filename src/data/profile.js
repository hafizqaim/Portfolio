// Core identity + contact. Sourced from Muhammad Qaim Ali's resume and
// the GitHub profile (github.com/hafizqaim), confirmed by Qaim. Edit freely.

export const profile = {
  name: 'Muhammad Qaim Ali',
  handle: 'hafizqaim',
  role: 'AI / ML Engineer',
  tagline: 'I build AI systems that see, reason, and ship.',
  location: 'Islamabad, Pakistan',
  workMode: 'On-site / Remote',
  education: 'FAST-NUCES · B.S. AI',
  status: 'Open to AI / ML Engineer roles',
  available: true,

  lede:
    'AI/ML Engineer with 1.5+ years delivering production-grade systems across healthcare, fintech, e-commerce, and manufacturing — from a 3D model that drafts MRI reports to agentic automation infrastructure and real-time streaming pipelines deployed on AWS.',

  bio: [
    "I'm **Muhammad Qaim Ali**, an AI & Machine Learning Engineer based in Islamabad with a **B.S. in Artificial Intelligence** from **FAST-NUCES**. I like the part of this field where research ideas have to survive contact with real systems — where a model isn't done until it's served, evaluated, and useful to someone.",
    "My flagship project, **PAB MRI**, is a 3D vision-language model that turns raw MRI scans into structured clinical reports, fine-tuned with **LoRA** over a 4,000+ scan dataset inside a full MLOps workflow. Alongside it I've shipped an **Intelligent Clinic System** — a multi-tenant healthcare API pairing RAG with anomaly detection — an **Ecommerce Data Pipeline** unifying real-time and historical analytics on Kafka and Spark, plus computer-vision systems for manufacturing defect and workplace-safety detection.",
    "I sharpened my retrieval and vector-database skills as an **AI/ML Engineering Intern at Systems Limited** and a **Machine Learning Intern at Arbisoft**, where I cut query latency by migrating knowledge bases onto Qdrant and gRPC. As an independent contractor I've also delivered **100+ five-star engagements** for direct clients across e-commerce, fintech, healthcare, and social media — architecting agentic reply systems, resilient scraping infrastructure, and lead-gen pipelines — and I'm comfortable across the full ML lifecycle: from notebooks to Dockerised, Airflow-orchestrated, CI/CD-driven services on AWS.",
    "I'm currently a **Technical Content Engineer at Educative**, sharpening AI mock-interview quality and production prompt-engineering for generative agents, while staying open to full-time **Machine Learning / AI Engineer** roles — on-site in Islamabad or remote anywhere.",
  ],

  // Drop a real screenshot/photo here if you want; otherwise the animated
  // viewport renders in the hero.
  links: {
    github: 'https://github.com/hafizqaim',
    linkedin: 'https://www.linkedin.com/in/qaimali-ai',
    linktree: 'https://linktr.ee/mqaimali',
    email: 'researchtycoons@gmail.com',
    phone: '+92 314 4179229',
  },

  // CV PDF lives in /public. The Resume buttons serve this file.
  resumeUrl: './Muhammad_Qaim_Ali_Resume.pdf',

  certification: {
    name: 'GitHub Foundations (GH-900)',
    issuer: 'GitHub · 2026',
    url: 'https://learn.microsoft.com/en-us/users/qaimali-ai/credentials/EE64F6374DD586B3',
  },

  stats: [
    { n: '100+ · 5★', l: 'Client engagements delivered' },
    { n: "Dean's List", l: 'FAST-NUCES · 7th & 8th sem' },
    { n: 'Silver Medal', l: '1st semester, AI' },
  ],

  focus: [
    { k: '01 — Medical AI', v: 'Imaging & Reports', d: '3D vision-language & DICOM pipelines for healthcare.' },
    { k: '02 — Vision', v: 'Computer Vision', d: 'Detection & classification with YOLOv8, ResNet, OpenCV.' },
    { k: '03 — Retrieval', v: 'RAG & Agents', d: 'Grounded answers and agentic systems over Qdrant / pgvector.' },
    { k: '04 — Data & MLOps', v: 'Pipelines & APIs', d: 'Kafka, Spark, Airflow, Docker & FastAPI on AWS.' },
  ],
}
