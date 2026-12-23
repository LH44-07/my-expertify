import {
  FiCompass,
  FiMessageSquare,
  FiBookOpen,
  FiCode,
  FiFileText,
  FiUsers,
} from 'react-icons/fi'

// NOTE: all people, projects and prices below are sample data for the demo.

export const categories = [
  'Career Guidance',
  'Web Development',
  'Data & Analytics',
  'Design',
  'Interview Prep',
  'Cloud & DevOps',
  'Skill Development',
]

export const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)

/* ---------------- Services ---------------- */
export const services = [
  {
    slug: 'career-guidance',
    title: 'Career Guidance',
    icon: FiCompass,
    short: 'Get practical guidance when planning your career.',
    description:
      'Not sure which path to take after graduation, or thinking about switching fields? Talk to someone who has been through it and get a clear, realistic plan.',
    points: [
      'Choosing a career path or a specialisation',
      'Planning higher studies or competitive exams',
      'Switching from one field to another',
      'Building a step-by-step roadmap for the next 6–12 months',
    ],
  },
  {
    slug: 'expert-consultation',
    title: 'Expert Consultation',
    icon: FiMessageSquare,
    short: 'Talk to people with experience in the area you need help with.',
    description:
      'Book a one-to-one conversation with someone who works in the field. Good for getting a second opinion or clearing doubts quickly.',
    points: [
      'One-to-one discussion on a specific question',
      'Reviewing a plan, idea or approach',
      'Understanding how things work in a real workplace',
      'Advice on tools, technologies and next steps',
    ],
  },
  {
    slug: 'skill-development',
    title: 'Skill Development',
    icon: FiBookOpen,
    short: 'Find guidance and resources to improve your skills.',
    description:
      'Learn with direction instead of guessing what to study next. Mentors help you pick topics, practise properly and track progress.',
    points: [
      'A learning plan for programming, design or data skills',
      'Regular practice and feedback',
      'Recommended resources and exercises',
      'Help with staying consistent',
    ],
  },
  {
    slug: 'project-support',
    title: 'Project Support',
    icon: FiCode,
    short: 'Get help with ideas, projects and technical work.',
    description:
      'Whether it is a college project, a portfolio piece or a small client task, get help from people who have built similar things before.',
    points: [
      'Finalising a project idea and its scope',
      'Help with design, coding and debugging',
      'Reviewing your work before submission',
      'Deployment and documentation support',
    ],
  },
  {
    slug: 'resume-interview',
    title: 'Resume & Interview Prep',
    icon: FiFileText,
    short: 'Improve your resume and practise for interviews.',
    description:
      'Get your resume reviewed and practise with mock interviews so you feel prepared for campus placements and job interviews.',
    points: [
      'Resume and LinkedIn profile review',
      'Mock technical and HR interviews',
      'Feedback on how you answer questions',
      'Tips for group discussions and aptitude rounds',
    ],
  },
  {
    slug: 'mentorship',
    title: 'Mentorship Sessions',
    icon: FiUsers,
    short: 'Regular sessions with a mentor who knows your goals.',
    description:
      'If you would like ongoing support instead of a one-time chat, pick a mentor and meet regularly to work toward a goal.',
    points: [
      'Weekly or fortnightly sessions',
      'Goal setting and progress reviews',
      'Support through placements or a career change',
      'Someone to ask when you get stuck',
    ],
  },
]

/* ---------------- Experts ---------------- */
export const experts = [
  {
    id: 'ananya-sharma',
    name: 'Ananya Sharma',
    title: 'Career Coach',
    category: 'Career Guidance',
    experience: '7 years',
    rate: 600,
    location: 'Delhi',
    skills: ['Career Planning', 'Higher Studies', 'Career Switch'],
    about:
      'Ananya has spent seven years helping students and early-career professionals decide what to do next. She focuses on realistic plans rather than big promises.',
    helps: [
      'Choosing between a job, MTech or MBA',
      'Planning a career switch into tech',
      'Creating a simple 6-month roadmap',
    ],
  },
  {
    id: 'rohit-verma',
    name: 'Rohit Verma',
    title: 'Full-Stack Developer',
    category: 'Web Development',
    experience: '6 years',
    rate: 900,
    location: 'Bengaluru',
    skills: ['React', 'Node.js', 'MongoDB'],
    about:
      'Rohit builds web applications for startups and mentors students who want to get better at React and backend basics.',
    helps: [
      'Planning and building a MERN project',
      'Code reviews and debugging sessions',
      'Choosing a tech stack for a new idea',
    ],
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    title: 'Data Analyst',
    category: 'Data & Analytics',
    experience: '5 years',
    rate: 800,
    location: 'Pune',
    skills: ['Python', 'SQL', 'Power BI'],
    about:
      'Priya works with business data every day. She helps beginners understand how analysis is actually done at work.',
    helps: [
      'Cleaning and analysing a dataset',
      'Building dashboards in Power BI',
      'SQL practice for interviews',
    ],
  },
  {
    id: 'arjun-mehta',
    title: 'UI/UX Designer',
    name: 'Arjun Mehta',
    category: 'Design',
    experience: '4 years',
    rate: 700,
    location: 'Mumbai',
    skills: ['Figma', 'Wireframing', 'Design Systems'],
    about:
      'Arjun designs mobile and web interfaces. He enjoys helping people turn a rough idea into clear screens.',
    helps: [
      'Wireframes and prototypes in Figma',
      'Feedback on an existing design',
      'Building a design portfolio',
    ],
  },
  {
    id: 'sneha-kapoor',
    name: 'Sneha Kapoor',
    title: 'HR & Interview Coach',
    category: 'Interview Prep',
    experience: '8 years',
    rate: 500,
    location: 'Gurugram',
    skills: ['Mock Interviews', 'Resume Review', 'HR Rounds'],
    about:
      'Sneha has taken hundreds of interviews from the hiring side, and now helps candidates prepare for them.',
    helps: [
      'Mock HR and managerial interviews',
      'Resume and LinkedIn review',
      'Answering "tell me about yourself"',
    ],
  },
  {
    id: 'karan-singh',
    name: 'Karan Singh',
    title: 'Cloud Engineer',
    category: 'Cloud & DevOps',
    experience: '6 years',
    rate: 1000,
    location: 'Hyderabad',
    skills: ['AWS', 'Docker', 'CI/CD'],
    about:
      'Karan works on cloud infrastructure and helps students understand deployment, containers and pipelines with hands-on examples.',
    helps: [
      'Deploying a web app on AWS',
      'Learning Docker step by step',
      'Setting up a simple CI/CD pipeline',
    ],
  },
  {
    id: 'meera-iyer',
    name: 'Meera Iyer',
    title: 'Python & DSA Mentor',
    category: 'Skill Development',
    experience: '5 years',
    rate: 450,
    location: 'Chennai',
    skills: ['Python', 'DSA', 'Problem Solving'],
    about:
      'Meera mentors students who want to get comfortable with Python and data structures before placements.',
    helps: [
      'A weekly practice plan for DSA',
      'Explaining concepts you are stuck on',
      'Preparing for coding rounds',
    ],
  },
  {
    id: 'vikram-rao',
    name: 'Vikram Rao',
    title: 'Machine Learning Mentor',
    category: 'Data & Analytics',
    experience: '6 years',
    rate: 900,
    location: 'Jaipur',
    skills: ['Machine Learning', 'scikit-learn', 'Project Guidance'],
    about:
      'Vikram guides final-year students on machine learning projects, from choosing a problem to presenting the results.',
    helps: [
      'Choosing a dataset and problem',
      'Model building and evaluation',
      'Preparing for project viva',
    ],
  },
]

/* ---------------- Projects ---------------- */
export const projects = [
  {
    id: 'photographer-portfolio',
    title: 'Portfolio website for a photographer',
    category: 'Web Development',
    budget: '₹8,000 – ₹15,000',
    duration: '2 weeks',
    level: 'Beginner friendly',
    posted: '2 days ago',
    skills: ['React', 'CSS', 'Responsive design'],
    description:
      'A freelance photographer needs a simple portfolio website with a gallery, an about page and a contact form. Design references will be shared after selection.',
    requirements: [
      'Responsive layout for mobile and desktop',
      'Image gallery with categories',
      'Contact form (front end only is fine)',
    ],
  },
  {
    id: 'resume-review-freshers',
    title: 'Resume and LinkedIn review for fresher roles',
    category: 'Career Guidance',
    budget: '₹500 – ₹1,500',
    duration: '2 days',
    level: 'Beginner friendly',
    posted: '3 days ago',
    skills: ['Resume Review', 'LinkedIn', 'Feedback'],
    description:
      'A final-year student wants a detailed review of their resume and LinkedIn profile before campus placements begin.',
    requirements: [
      'Written feedback on the resume',
      'Suggestions for improving the LinkedIn profile',
      'A short call to discuss the changes',
    ],
  },
  {
    id: 'sales-dashboard',
    title: 'Sales dashboard in Power BI',
    category: 'Data & Analytics',
    budget: '₹6,000 – ₹12,000',
    duration: '10 days',
    level: 'Intermediate',
    posted: '4 days ago',
    skills: ['Power BI', 'SQL', 'Excel'],
    description:
      'A small retail business wants a dashboard showing monthly sales, top products and region-wise performance from their Excel sheets.',
    requirements: [
      'Clean the data provided in Excel',
      'Build a dashboard with 4–5 charts',
      'A short guide on how to update it',
    ],
  },
  {
    id: 'fitness-app-ui',
    title: 'Mobile app UI design for a fitness startup',
    category: 'Design',
    budget: '₹10,000 – ₹20,000',
    duration: '3 weeks',
    level: 'Intermediate',
    posted: '5 days ago',
    skills: ['Figma', 'Mobile UI', 'Prototyping'],
    description:
      'An early-stage startup needs around 12 app screens designed, including onboarding, workout plans and a progress page.',
    requirements: [
      'Low-fidelity wireframes first',
      'Final screens in Figma',
      'A clickable prototype',
    ],
  },
  {
    id: 'mock-interviews',
    title: 'Mock interview practice for campus placements',
    category: 'Interview Prep',
    budget: '₹1,000 – ₹3,000',
    duration: '1 week',
    level: 'Beginner friendly',
    posted: '1 week ago',
    skills: ['Mock Interviews', 'HR Rounds', 'Feedback'],
    description:
      'A group of four students is looking for someone to conduct mock technical and HR interviews and give feedback after each one.',
    requirements: [
      'Two mock interview rounds per student',
      'Written feedback after each round',
      'Experience in taking interviews is preferred',
    ],
  },
  {
    id: 'deploy-mern-aws',
    title: 'Deploy a MERN app on AWS',
    category: 'Cloud & DevOps',
    budget: '₹5,000 – ₹9,000',
    duration: '1 week',
    level: 'Intermediate',
    posted: '1 week ago',
    skills: ['AWS', 'Node.js', 'Nginx'],
    description:
      'A working MERN application needs to be deployed on an AWS EC2 instance with a domain name and HTTPS.',
    requirements: [
      'Set up the server and database',
      'Configure domain and HTTPS',
      'Short document explaining the setup',
    ],
  },
  {
    id: 'python-dsa-mentoring',
    title: 'Python and DSA weekly mentoring',
    category: 'Skill Development',
    budget: '₹3,000 – ₹5,000 / month',
    duration: '1 month',
    level: 'Beginner friendly',
    posted: '1 week ago',
    skills: ['Python', 'DSA', 'Mentoring'],
    description:
      'A second-year student wants a mentor for weekly sessions to get better at Python and data structures.',
    requirements: [
      'Two sessions per week',
      'Practice problems between sessions',
      'Progress check at the end of the month',
    ],
  },
  {
    id: 'final-year-ml-project',
    title: 'Help with a final-year machine learning project',
    category: 'Data & Analytics',
    budget: '₹7,000 – ₹14,000',
    duration: '4 weeks',
    level: 'Intermediate',
    posted: '2 weeks ago',
    skills: ['Machine Learning', 'Python', 'scikit-learn'],
    description:
      'A BTech student needs guidance on a house-price prediction project, including model selection, evaluation and report writing.',
    requirements: [
      'Guidance on the model and evaluation',
      'Review of code and the project report',
      'Help preparing for the viva',
    ],
  },
]
