export const resume = {
  name: 'Noman Karim',
  title: 'Software Developer | AI/ML Enthusiast',
  subtitle: 'Computer Science and Engineering Undergraduate',
  email: 'karimnoman97@gmail.com',
  location: 'Bangladesh',
  github: 'https://github.com/nomankarim8',
  portfolio: 'https://nomankarim8.github.io/nomanakarim8-Portfolio/',
  summary:
    'Computer Science and Engineering undergraduate at City University, Bangladesh, developing practical software applications across web development, Python, machine learning, and computer vision. Experienced in building complete project workflows, from responsive interfaces and backend services to data analysis and voice-enabled interactions.',
  education: {
    degree: 'Bachelor of Science in Computer Science and Engineering',
    institution: 'City University, Bangladesh',
    status: 'In Progress',
  },
  skills: {
    programming: ['Python', 'JavaScript', 'TypeScript'],
    frontend: ['HTML5', 'CSS3', 'React', 'Tailwind CSS'],
    backend: ['FastAPI', 'Express', 'REST API Development'],
    ai: ['NumPy', 'Pandas', 'Scikit-learn', 'Machine Learning', 'Computer Vision'],
    database: ['MySQL', 'SQL'],
    tools: ['Git', 'GitHub', 'VS Code'],
    platforms: ['Firebase', 'Gemini API'],
  },
  projects: [
    {
      name: 'Project NIPA',
      technologies: 'React, TypeScript, Express, Gemini, Firebase',
      status: 'Implemented',
      bullets: [
        'Built a voice-first multimodal assistant supporting text and microphone input, streamed responses, and image or document uploads.',
        'Implemented personal memory, conversation history, habit and journal records, timers, and optional Google Workspace integrations.',
      ],
      github: 'https://github.com/nomankarim8/Project-NIPA',
    },
    {
      name: 'Smart Parking with ALPR',
      technologies: 'Python, FastAPI, React, TypeScript, MySQL, OpenCV',
      status: 'In Development',
      bullets: [
        'Developed vehicle, slot, entry, exit, payment, and parking-history workflows in a full-stack parking operations interface.',
        'Built camera-assisted OCR review with confidence-aware plate handling; physical-camera and trained-model deployment remains configuration-dependent.',
      ],
      github: 'https://github.com/nomankarim8/smart-parking',
      live: 'https://nomankarim8.github.io/smart-parking/',
    },
    {
      name: 'NILA — AI Voice Assistant',
      technologies: 'Python, Speech Recognition, Text-to-Speech, OpenAI',
      status: 'Implemented',
      bullets: [
        'Built a Python voice assistant with microphone input, speech recognition, synthesized responses, and text-based fallback.',
        'Added voice commands for common web destinations and optional OpenAI-powered conversational responses.',
      ],
      github: 'https://github.com/nomankarim8/Project-NILA',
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
