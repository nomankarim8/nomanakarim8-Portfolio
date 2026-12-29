export const resume = {
  name: 'Noman Karim',
  title: 'Developer | AI/ML Enthusiast | CSE Undergraduate',
  email: 'karimnoman97@gmail.com',
  location: 'Bangladesh',
  github: 'https://github.com/nomankarim8',
  portfolio: 'https://nomankarim8.github.io/nomanakarim8-Portfolio/',
  summary:
    'Computer Science and Engineering undergraduate at City University, Bangladesh, with hands-on project experience in software development, Python, machine learning, and modern web technologies. Interested in developing practical software solutions and intelligent applications while strengthening engineering and problem-solving skills.',
  education: {
    degree: 'Bachelor of Science in Computer Science and Engineering',
    institution: 'City University, Bangladesh',
    status: 'In Progress',
  },
  skills: {
    programming: ['Python', 'JavaScript', 'TypeScript'],
    frontend: ['HTML5', 'CSS3', 'React', 'Tailwind CSS'],
    backend: ['FastAPI', 'PHP', 'REST API Development'],
    ai: ['NumPy', 'Pandas', 'Scikit-learn', 'Machine Learning', 'Computer Vision'],
    database: ['MySQL', 'SQL'],
    tools: ['Git', 'GitHub', 'VS Code', 'Figma', 'Arduino'],
  },
  projects: [
    {
      name: 'Project NIPA',
      technologies: 'React, TypeScript, Express, Gemini, Firebase',
      status: 'Implemented',
      bullets: [
        'Built a voice-first multimodal assistant with text and microphone input, streamed responses, visual and document uploads, and browser speech fallback.',
        'Implemented personal memory, conversation history, habit and journal records, timers, and optional Google Workspace actions.',
      ],
      github: 'https://github.com/nomankarim8/Project-NIPA',
    },
    {
      name: 'Smart Parking with ALPR',
      technologies: 'Python, FastAPI, React, TypeScript, MySQL, OpenCV',
      status: 'In Development',
      bullets: [
        'Developed a full-stack parking operations interface covering vehicles, slot allocation, entry and exit workflows, payments, and parking history.',
        'Integrated a camera/OCR workflow for confidence-aware plate review; real camera, hardware, trained-model, and production integrations remain configuration-dependent.',
      ],
      github: 'https://github.com/nomankarim8/smart-parking',
      live: 'https://nomankarim8.github.io/smart-parking/',
    },
    {
      name: 'Python, Data Visualization and Machine Learning Laboratory',
      technologies: 'Python, NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn',
      status: 'Completed',
      bullets: [
        'Completed 12 laboratory experiments using standalone Python scripts, Jupyter notebooks, captured execution logs, and generated plots.',
        'Documented NumPy, Pandas, visualization, data preprocessing, and machine-learning workflows with reproducible source code.',
      ],
      github: 'https://github.com/nomankarim8/Insurance-Claim-Fraud-Detection',
    },
    {
      name: 'Ncover — Academic Cover Page Generator',
      technologies: 'React, TypeScript, Tailwind CSS, html2canvas, jsPDF',
      status: 'Implemented',
      bullets: [
        'Developed a responsive A4 cover-page generator with live previews, student and teacher details, optional university-logo upload, and PDF export.',
      ],
      github: 'https://github.com/nomankarim8/ncover',
      live: 'https://nomankarim8.github.io/Ncover/',
    },
  ],
  omitted: [
    'No verified formal employment or internship.',
    'No verified completion certificates or credential URLs.',
    'No graduation date, CGPA, academic rank, awards, or certifications.',
    'No private phone number or home address.',
  ],
} as const
