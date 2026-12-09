// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Sahil Negi',
  role: 'Software Engineer — Backend & AI',
  headline: 'I build production backends and LLM-powered systems.',
  summary:
    'Backend & AI engineer at a robotics automation startup. I ship Python services with FastAPI, multi-agent LLM systems with LangGraph and RAG, and real-time speech and vision pipelines.',
  email: 'sahilnegi.dev@gmail.com',
  github: 'https://github.com/sahilnegin',
  linkedin: 'https://www.linkedin.com/in/sahil-negi',

  // Resume PDF in /public. Leave empty to hide the "Resume" buttons.
  resume: 'Sahil_Negi_Resume.pdf',

  // Contact form: create a free form at https://formspree.io and paste its
  // ID here (the part after /f/, e.g. 'xpwzgkdq'). Leave empty and the form
  // opens the visitor's email app instead.
  formspreeId: 'mrpkebgv',

  available: true,
  availabilityText: 'Open to Backend / AI Engineer roles & freelance work',
}

export const about = {
  paragraphs: [
    'I’m a Software Engineer at AlphaDroid, a robotics automation startup, where I joined as an intern in August 2025 and was promoted to Software Engineer in February 2026. My work sits where backend engineering meets applied AI: agentic voice assistants, document-extraction pipelines and the APIs that connect them to robots and hospital systems.',
    'Before that I spent a year freelancing, building and deploying production backends with FastAPI and Flask — secure REST APIs, well-designed PostgreSQL schemas, CI/CD and Docker. I’m currently pursuing an MCA in AI & ML at Chandigarh University.',
  ],
  facts: [
    { label: 'Currently', value: 'Software Engineer @ AlphaDroid' },
    { label: 'Focus', value: 'Backend APIs · LLM agents · RAG · Speech & vision' },
    { label: 'Education', value: 'MCA in AI & ML, Chandigarh University (2028) · B.Com, University of Delhi' },
    { label: 'Open to', value: 'Backend / AI Engineer roles, freelance projects' },
  ],
}

export const experience = [
  {
    role: 'Software Engineer',
    company: 'AlphaDroid',
    period: 'Aug 2025 — Present',
    note: 'Promoted from Software Engineer Intern (Aug 2025 – Feb 2026) to Software Engineer (Feb 2026)',
    projects: [
      {
        title: 'Agentic AI Voice Assistant for Hospital Kiosks',
        stack: ['Python', 'FastAPI', 'LangGraph', 'OpenAI', 'LlamaIndex', 'WebRTC'],
        points: [
          'Multilingual voice assistant (English, Hindi, Marathi, Telugu) that lets patients register, verify via OTP, find a doctor, book and pay for appointments, and get directions — all by speaking.',
          'LangGraph multi-agent state graph with 7 specialist agents and hybrid routing: rule-based matching first, then an LLM intent classifier, with agent handoffs inside a single turn.',
          'Real-time speech pipeline: WebRTC streaming (FastRTC), Silero VAD, streaming speech-to-text over WebSocket with REST fallback, translation, text-to-speech, and a guardrail blocking medical advice.',
          'Agents call the hospital’s NestJS API through LLM function calling with Pydantic schemas; RAG over hospital knowledge with LlamaIndex; config-driven and Dockerized to onboard new hospitals without code changes.',
        ],
      },
      {
        title: 'AI Document Extraction Pipeline — Teleperformance',
        stack: ['FastAPI', 'YOLOv8', 'PaddleOCR', 'Gemini', 'PostgreSQL'],
        points: [
          'Multi-stage pipeline digitizing plant-specimen scans in batches: YOLOv8n region detection, PaddleOCR text extraction and Gemini structuring into PostgreSQL records.',
          'FastAPI services for batch AI orchestration and persistence, with audit logs, RBAC for 5+ roles and a React UI for human review.',
        ],
      },
      {
        title: 'Robot Kiosk Quiz Platform — Emami',
        stack: ['Express.js', 'MongoDB', 'PostgreSQL', 'face-api.js'],
        points: [
          'REST APIs for quizzes, responses and robot control (missions, navigation, pause/resume, stop, live status) with real-time face detection for presence checks.',
          'Ingestion pipeline processing thousands of user records with validation, cleaning and Google Sheets sync.',
        ],
      },
    ],
  },
  {
    role: 'Freelance Backend-Focused Full-Stack Developer',
    company: 'Self-employed',
    period: 'Jul 2023 — Apr 2024',
    projects: [
      {
        points: [
          'Built and deployed 5+ production backends with FastAPI and Flask; cut API response times by 35% through query tuning, indexing and caching.',
          'Designed REST APIs with JWT, OAuth2, RBAC and rate limiting on normalized PostgreSQL schemas; integrated OpenAI, AWS S3 and Google APIs; shipped with Docker and GitHub Actions CI/CD.',
        ],
      },
    ],
  },
]

export const services = [
  {
    icon: 'server',
    title: 'Backend & API Development',
    description:
      'Production REST APIs with FastAPI, Flask or Express: auth (JWT, OAuth2, RBAC), PostgreSQL schema design, performance tuning, Docker and CI/CD.',
  },
  {
    icon: 'cpu',
    title: 'AI Agents, LLMs & RAG',
    description:
      'Chatbots and assistants that actually do things: multi-agent workflows with LangGraph, tool calling into your APIs, and RAG over your documents.',
  },
  {
    icon: 'eye',
    title: 'Vision, OCR & Speech',
    description:
      'Pipelines that turn scans, images and audio into structured data: YOLO detection, OCR, LLM extraction, and real-time speech-to-text / text-to-speech.',
  },
]

export const process = [
  { step: '01', title: 'Understand', text: 'We discuss your goals, scope and timeline. You get a clear plan and estimate.' },
  { step: '02', title: 'Build', text: 'I build in small increments and share progress regularly, so there are no surprises.' },
  { step: '03', title: 'Ship & support', text: 'Deployment, handover and documentation — plus help after launch.' },
]

export const projects = [
  {
    title: 'AskMyNotes',
    description:
      'Fully offline RAG document assistant: PDF/TXT ingestion, chunking, local embeddings, ChromaDB semantic retrieval and answers from a locally run Mistral-7B — served by FastAPI with zero external API cost.',
    category: 'AI / ML',
    tags: ['FastAPI', 'ChromaDB', 'Mistral-7B', 'RAG'],
    repo: 'https://github.com/sahilnegin/AskMyNotes',
    live: '',
    featured: true,
  },
  {
    title: 'Chat App',
    description:
      'Real-time chat application with an Express backend, React frontend and MongoDB for message persistence.',
    category: 'Web App',
    tags: ['React', 'Express', 'MongoDB'],
    repo: 'https://github.com/sahilnegin/Chat-App',
    live: '',
    featured: true,
  },
  {
    title: 'Face Detection with Custom Data',
    description:
      'Face detection model trained on a custom dataset using YOLOv5, with the full pipeline documented in notebooks.',
    category: 'AI / ML',
    tags: ['Python', 'YOLOv5', 'Computer Vision'],
    repo: 'https://github.com/sahilnegin/Face-Detection-With-Custom-Data',
    live: '',
  },
  {
    title: 'Tweet Sentiment Analyzer',
    description: 'Sentiment analysis on tweets — preprocessing, modelling and evaluation in Jupyter notebooks.',
    category: 'AI / ML',
    tags: ['Python', 'NLP', 'Jupyter'],
    repo: 'https://github.com/sahilnegin/tweet-sentiment-analyzer',
    live: '',
  },
  {
    title: 'Spam or Not Spam',
    description: 'A text classifier that detects spam messages, built with Python.',
    category: 'AI / ML',
    tags: ['Python', 'NLP', 'Classification'],
    repo: 'https://github.com/sahilnegin/Spam-Or-Not-Spam',
    live: '',
  },
  {
    title: 'UI Dukan',
    description: 'A responsive frontend project with a modern, component-based UI.',
    category: 'Web App',
    tags: ['React', 'JavaScript'],
    repo: 'https://github.com/sahilnegin/Ui-dukan-project-harkirat',
    live: '',
  },
]

// Icons are mapped by name in src/sections/Skills.jsx (items without one just show text)
export const skills = [
  {
    group: 'AI & LLMs',
    items: ['LangGraph', 'LangChain', 'LlamaIndex', 'OpenAI', 'Gemini', 'RAG', 'Multi-Agent Systems', 'Tool Calling', 'ChromaDB'],
  },
  {
    group: 'Speech & Vision',
    items: ['Speech-to-Text', 'Text-to-Speech', 'Silero VAD', 'WebRTC', 'YOLOv8', 'OpenCV', 'PaddleOCR', 'Tesseract'],
  },
  {
    group: 'Backend',
    items: ['Python', 'FastAPI', 'Flask', 'Node.js', 'Express', 'Pydantic', 'WebSockets', 'REST APIs'],
  },
  { group: 'Databases', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Schema Design', 'Query Optimization'] },
  { group: 'DevOps & Cloud', items: ['Docker', 'GitHub Actions', 'AWS (EC2, S3)', 'Linux', 'Railway', 'Render'] },
  { group: 'Security & Other', items: ['JWT', 'OAuth2', 'RBAC', 'Rate Limiting', 'React', 'TypeScript', 'Pandas', 'NumPy', 'Git', 'Postman'] },
]

export const certifications = [
  'Computer Vision with OpenCV — Udemy (2025)',
  'MERN Stack Cohort — Harkirat Singh (2024)',
  'Python Bootcamp — Udemy (2023)',
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]
