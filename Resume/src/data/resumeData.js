export const RESUME_DATA = {
  personal: {
    name: 'GAUTAM KUMAR',
    role: 'B.Tech CSE Undergraduate',
    phone: '+91 7870645246',
    email: 'gautamsinghh31@gmail.com',
    location: 'Madhubani, Bihar, India',
    links: [
      { label: 'LinkedIn', url: 'https://linkedin.com/in/gautamkumar78' },
    ],
    summary:
      'B.Tech Computer Science and Engineering undergraduate at United Institute of Technology (2025–2029), pursuing a Minor in AI & Data Science through IIT Mandi CCE. Builds Python-based RAG applications and develops skills in data science, machine learning, and data structures and algorithms using C, C++, and Python.',
  },
  education: [
    {
      institution: 'United Institute of Technology (UGI)',
      location: 'Allahabad, UP',
      degree: 'Bachelor of Technology (B.Tech) — Computer Science & Engineering',
      period: '2025 – Expected 2029',
      id: 'UGI_CS_51250103 – 2029',
      details:
        'Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Management Systems (DBMS), Operating Systems.',
    },
    {
      institution:
        'Centre for Continuing Education (CCE), Indian Institute of Technology Mandi (IIT Mandi)',
      location: 'Himachal Pradesh',
      degree: 'Minor Program — Artificial Intelligence & Data Science',
      period: '2025 – 2026',
      id: 'IITMD_DSAI_2503437',
      details:
        'Co-issued with the National Skill Development Corporation (NSDC) & Masai. Covers Data Science, Machine Learning, and Deep Learning Fundamentals.',
    },
    {
      institution: 'H.B.J. College & Mount Carmel English School',
      location: 'Madhubani, Bihar',
      degree:
        'Senior Secondary (Class XII, Science — BSEB) & Secondary (Class X — CBSE)',
      period: '2021 – 2025',
      details:
        'Foundations in Mathematics, Physics, Chemistry, and Computer Applications.',
    },
  ],
  projects: [
    {
      title: 'Basic Retrieval-Augmented Generation (RAG) System',
      role: 'AI Application Builder',
      stack: 'Python, LangChain, Embeddings, Vector Search, OpenAI API, Streamlit',
      period: '2026',
      bullets: [
        'Implemented a basic RAG pipeline that ingests local documents, converts them into embeddings, and retrieves relevant context for question answering.',
        'Connected retrieval and generation steps to produce grounded, source-aware responses instead of relying solely on model memory.',
        'Explored document chunking, vector storage, and prompt construction patterns for knowledge-assistant workflows.',
      ],
    },
  ],
  skills: [
    {
      category: 'Programming Languages',
      items: ['C', 'C++', 'Python'],
    },
    {
      category: 'Web Technologies',
      items: ['HTML', 'CSS', 'Vite'],
    },
    {
      category: 'Data Science & ML',
      items: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-Learn'],
    },
    {
      category: 'Core CS',
      items: ['Data Structures & Algorithms (DSA)'],
    },
    {
      category: 'Developer Tools & AI',
      items: [
        'Git',
        'GitHub',
        'Vercel',
        'VS Code',
        'Jupyter Notebook',
        'Prompt Engineering (Outskill)',
        'Basic RAG System Building',
      ],
    },
  ],
  certifications: [
    {
      title: 'Minor in Artificial Intelligence (AI) & Data Science',
      issuer: 'IIT Mandi CCE & NSDC (Verified Credential)',
      meta: 'Ref: IITMD_DSAI_2503437',
    },
  ],
}
