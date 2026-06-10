import { createSlice } from '@reduxjs/toolkit';

const defaultProfile = {
  name: "Meron Mulugeta",
  title: "Creative Technologist & Frontend Developer",
  bio: "I am a 3rd year Information Systems student at Bahirdar Poly Campus with a passion for building beautiful, interactive web experiences. I specialize in React, modern CSS, and creating responsive user interfaces that delight users.",
  location: "Ethiopia, Bahirdar",
  email: "meronmulugeta684@gmail.com",
  github: "https://github.com/meronmulugeta1620",
  telegram: "https://t.me/Merina_005",
  avatar: "",
};

const defaultSkills = [
  "React",
  "HTML5 / CSS3",
  "JavaScript (ES6+)",
  "Node.js & Express.js",
  "Git & GitHub Actions",
  "Framer Motion",
  "Responsive UI/UX Design",
];

const defaultProjects = [
  {
    id: 1,
    title: "Snake Game",
    description: "A classic snake game built with vanilla JavaScript and HTML Canvas. Features smooth controls, score tracking, increasing speed, and a retro neon arcade aesthetic.",
    tags: ["JavaScript", "HTML Canvas", "CSS3", "Game Logic"],
    repoLink: "https://github.com/meronmulugeta1620/snake-game",
    demoLink: "https://meron-snake-game.netlify.app",
    image: "/snake_game.png"
  },
  {
    id: 2,
    title: "Simple Calculator",
    description: "A sleek and responsive calculator web app with a glassmorphism UI. Supports all basic arithmetic operations with smooth button animations and keyboard input.",
    tags: ["JavaScript", "HTML5", "CSS3", "Responsive Design"],
    repoLink: "https://github.com/meronmulugeta1620/calc",
    demoLink: "https://meri-calc.netlify.app/",
    image: "/calculator_app.png"
  },
  {
    id: 3,
    title: "Quiz App",
    description: "An interactive multi-choice quiz application with a timer, score tracking, progress bar, and instant answer feedback. Built with React and animated with Framer Motion.",
    tags: ["React", "Framer Motion", "CSS3", "State Management"],
    repoLink: "https://github.com/meronmulugeta1620/quiz-app",
    demoLink: "https://meron-quiz.netlify.app",
    image: "/quiz_app.png"
  }
];

const defaultExperiences = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "Self-Directed Projects",
    duration: "2024 - Present",
    details: "Developing modern web applications using React, Redux, and Framer Motion. Building responsive, accessible interfaces with custom animation systems and clean component architecture."
  },
  {
    id: 2,
    role: "Frontend Intern",
    company: "Askuala",
    duration: "2026",
    details: "Built interactive web UI mockups and integrated RESTful endpoints. Created cross-browser layout styles and responsive styling assets working with a collaborative dev team."
  }
];

const defaultAnalytics = {
  views: 3105,
  projectClicks: 1422,
  chatInteractions: 318,
  contactSubmissions: 45,
};

const loadState = () => {
  try {
    const serializedState = localStorage.getItem('portfolio-data');
    if (serializedState === null) {
      return {
        profile: defaultProfile,
        skills: defaultSkills,
        projects: defaultProjects,
        experiences: defaultExperiences,
        analytics: defaultAnalytics,
        messages: [],
        activeTab: 'about',
      };
    }
    const state = JSON.parse(serializedState);
    if (!state.activeTab) state.activeTab = 'about';
    return state;
  } catch (err) {
    return {
      profile: defaultProfile,
      skills: defaultSkills,
      projects: defaultProjects,
      experiences: defaultExperiences,
      analytics: defaultAnalytics,
      messages: [],
      activeTab: 'about',
    };
  }
};

const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('portfolio-data', serializedState);
  } catch (err) {
    console.error("Could not save portfolio state", err);
  }
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState: loadState(),
  reducers: {
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    updateProfile: (state, action) => {
      state.profile = { ...state.profile, ...action.payload };
      saveState(state);
    },
    addSkill: (state, action) => {
      if (action.payload && !state.skills.includes(action.payload)) {
        state.skills.push(action.payload);
        saveState(state);
      }
    },
    deleteSkill: (state, action) => {
      state.skills = state.skills.filter(s => s !== action.payload);
      saveState(state);
    },
    updateSkills: (state, action) => {
      state.skills = action.payload;
      saveState(state);
    },
    addProject: (state, action) => {
      state.projects.push(action.payload);
      saveState(state);
    },
    updateProject: (state, action) => {
      const index = state.projects.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.projects[index] = action.payload;
        saveState(state);
      }
    },
    deleteProject: (state, action) => {
      state.projects = state.projects.filter(p => p.id !== action.payload);
      saveState(state);
    },
    addExperience: (state, action) => {
      state.experiences.push(action.payload);
      saveState(state);
    },
    updateExperience: (state, action) => {
      const index = state.experiences.findIndex(e => e.id === action.payload.id);
      if (index !== -1) {
        state.experiences[index] = action.payload;
        saveState(state);
      }
    },
    deleteExperience: (state, action) => {
      state.experiences = state.experiences.filter(e => e.id !== action.payload);
      saveState(state);
    },
    incrementViews: (state) => {
      state.analytics.views += 1;
      saveState(state);
    },
    simulateTraffic: (state, action) => {
      state.analytics.views += action.payload.views || 0;
      state.analytics.projectClicks += action.payload.clicks || 0;
      saveState(state);
    },
    incrementProjectClicks: (state) => {
      state.analytics.projectClicks += 1;
      saveState(state);
    },
    incrementChatInteractions: (state) => {
      state.analytics.chatInteractions += 1;
      saveState(state);
    },
    addContactMessage: (state, action) => {
      state.messages.push(action.payload);
      state.analytics.contactSubmissions += 1;
      saveState(state);
    },
    deleteContactMessage: (state, action) => {
      state.messages = state.messages.filter(m => m.id !== action.payload);
      saveState(state);
    },
    importPortfolio: (state, action) => {
      const imported = action.payload;
      if (imported.profile) state.profile = imported.profile;
      if (imported.skills) state.skills = imported.skills;
      if (imported.projects) state.projects = imported.projects;
      if (imported.experiences) state.experiences = imported.experiences;
      if (imported.analytics) state.analytics = imported.analytics;
      if (imported.messages) state.messages = imported.messages;
      saveState(state);
    },
  },
});

export const {
  setActiveTab,
  updateProfile,
  addSkill,
  deleteSkill,
  updateSkills,
  addProject,
  updateProject,
  deleteProject,
  addExperience,
  updateExperience,
  deleteExperience,
  incrementViews,
  simulateTraffic,
  incrementProjectClicks,
  incrementChatInteractions,
  addContactMessage,
  deleteContactMessage,
  importPortfolio,
} = portfolioSlice.actions;

export default portfolioSlice.reducer;
