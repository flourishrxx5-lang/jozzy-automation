
/* ==========================================
   JOZZY ACADEMY — COMPLETE LEARNING SYSTEM
   PART 1: FOUNDATION + FIRST 5 SCHOOLS
   ========================================== */

"use strict";

const JozzyAcademy = {
  version: "1.0.0",
  name: "Jozzy Academy",
  storageKey: "jozzyAcademyProgress",

  progress: {
    completed: [],
    quizScores: {},
    lastLesson: null
  }
};

const schools = [

  // 1. AI & ARTIFICIAL INTELLIGENCE
  {
    id: "artificial-intelligence",
    title: "AI & Artificial Intelligence",
    category: "Technology",
    icon: "🤖",
    color: "#7657e8",
    description: "Learn how to use artificial intelligence to create, work smarter and build digital opportunities.",
    modules: [
      {
        title: "Introduction to Artificial Intelligence",
        description: "Understand AI and how it works.",
        lessons: [
          "What is Artificial Intelligence?",
          "Types of AI explained",
          "How AI tools work",
          "Everyday uses of AI"
        ]
      },
      {
        title: "Mastering AI Tools",
        description: "Learn to use popular AI assistants.",
        lessons: [
          "Getting started with ChatGPT",
          "Using Gemini effectively",
          "Exploring Claude and other AI tools",
          "Choosing the right AI tool"
        ]
      },
      {
        title: "Prompt Engineering",
        description: "Learn how to communicate effectively with AI.",
        lessons: [
          "What is a prompt?",
          "Writing clear instructions",
          "Advanced prompt techniques",
          "Creating reusable prompts"
        ]
      },
      {
        title: "AI Productivity & Business",
        description: "Use AI to improve productivity and create opportunities.",
        lessons: [
          "AI for everyday productivity",
          "AI for business ideas",
          "Automating simple tasks",
          "Building an AI-powered workflow"
        ]
      }
    ]
  },

  // 2. AI STORYTELLING
  {
    id: "ai-storytelling",
    title: "AI Storytelling & Animation",
    category: "Creative Skills",
    icon: "🎬",
    color: "#e45c91",
    description: "Create engaging stories, animated characters and cinematic videos using AI.",
    modules: [
      {
        title: "Story Development",
        description: "Learn to create stories people want to watch.",
        lessons: [
          "Finding powerful story ideas",
          "Building interesting characters",
          "Writing engaging story plots",
          "Creating suspense and emotional moments"
        ]
      },
      {
        title: "AI Image Creation",
        description: "Generate characters and environments.",
        lessons: [
          "Introduction to AI image generators",
          "Writing detailed image prompts",
          "Maintaining character consistency",
          "Creating cinematic environments"
        ]
      },
      {
        title: "AI Video Production",
        description: "Turn images and scripts into videos.",
        lessons: [
          "Introduction to AI video generators",
          "Creating image-to-video scenes",
          "Camera movement and cinematic shots",
          "Building complete story sequences"
        ]
      },
      {
        title: "Editing & Publishing",
        description: "Edit and publish professional story videos.",
        lessons: [
          "Editing with CapCut",
          "Adding dialogue and sound effects",
          "Creating thumbnails and titles",
          "Publishing stories on YouTube"
        ]
      }
    ]
  },

  // 3. GRAPHIC DESIGN
  {
    id: "graphic-design",
    title: "Graphic Design",
    category: "Creative Skills",
    icon: "🎨",
    color: "#f0a34a",
    description: "Learn to design beautiful graphics, posters, logos and professional brand materials.",
    modules: [
      {
        title: "Design Fundamentals",
        description: "Understand the principles of good design.",
        lessons: [
          "Introduction to graphic design",
          "Understanding colours",
          "Typography and font selection",
          "Layout and visual balance"
        ]
      },
      {
        title: "Canva Masterclass",
        description: "Learn to design using Canva.",
        lessons: [
          "Getting started with Canva",
          "Creating social media designs",
          "Designing flyers and posters",
          "Using Canva templates effectively"
        ]
      },
      {
        title: "Brand Identity Design",
        description: "Create professional visual identities.",
        lessons: [
          "Understanding brand identity",
          "Logo design principles",
          "Creating brand colour palettes",
          "Building a brand kit"
        ]
      },
      {
        title: "Professional Design Projects",
        description: "Build a portfolio through practical projects.",
        lessons: [
          "Designing a business flyer",
          "Creating a YouTube thumbnail",
          "Designing a promotional poster",
          "Building your design portfolio"
        ]
      }
    ]
  },

  // 4. VIDEO EDITING
  {
    id: "video-editing",
    title: "Video Editing & Production",
    category: "Creative Skills",
    icon: "🎥",
    color: "#e45b54",
    description: "Master video editing, storytelling, transitions, sound and professional content production.",
    modules: [
      {
        title: "Video Editing Fundamentals",
        description: "Understand the basics of video editing.",
        lessons: [
          "Introduction to video editing",
          "Understanding video formats",
          "Learning the editing timeline",
          "Basic cuts and transitions"
        ]
      },
      {
        title: "CapCut Masterclass",
        description: "Learn mobile and desktop video editing.",
        lessons: [
          "Getting started with CapCut",
          "Cutting and arranging clips",
          "Adding text and effects",
          "Exporting high-quality videos"
        ]
      },
      {
        title: "Advanced Editing",
        description: "Improve your editing quality.",
        lessons: [
          "Keyframes and animations",
          "Colour correction",
          "Sound design and audio mixing",
          "Professional transitions"
        ]
      },
      {
        title: "Content Production",
        description: "Create videos for online platforms.",
        lessons: [
          "Editing YouTube videos",
          "Creating Instagram Reels",
          "Making engaging TikTok videos",
          "Building a video editing portfolio"
        ]
      }
    ]
  },

  // 5. CONTENT CREATION
  {
    id: "content-creation",
    title: "Content Creation & Social Media",
    category: "Digital Business",
    icon: "📱",
    color: "#36a9a0",
    description: "Learn how to create engaging content and grow an audience across social platforms.",
    modules: [
      {
        title: "Content Creation Basics",
        description: "Understand how successful content is created.",
        lessons: [
          "What is content creation?",
          "Choosing your content niche",
          "Understanding your audience",
          "Developing a content strategy"
        ]
      },
      {
        title: "Social Media Growth",
        description: "Learn how to grow your online presence.",
        lessons: [
          "Understanding social media algorithms",
          "Creating engaging posts",
          "Building audience engagement",
          "Developing a consistent posting schedule"
        ]
      },
      {
        title: "YouTube & TikTok",
        description: "Build and manage content channels.",
        lessons: [
          "Starting a YouTube channel",
          "Creating effective Shorts",
          "Understanding TikTok content",
          "Improving video retention"
        ]
      },
      {
        title: "Content Monetization",
        description: "Explore ways to earn from content.",
        lessons: [
          "Understanding creator monetization",
          "Affiliate marketing basics",
          "Brand deals and sponsorships",
          "Building multiple income streams"
        ]
      }
    ]
  },

  // 6. DIGITAL MARKETING
  {
    id: "digital-marketing",
    title: "Digital Marketing & Advertising",
    category: "Digital Business",
    icon: "📣",
    color: "#e69b45",
    description: "Learn how businesses attract customers, promote products and generate sales online.",
    modules: [
      {
        title: "Digital Marketing Fundamentals",
        description: "Understand the digital marketing landscape.",
        lessons: [
          "What is digital marketing?",
          "Understanding marketing channels",
          "Identifying target audiences",
          "Creating a marketing strategy"
        ]
      },
      {
        title: "Social Media Advertising",
        description: "Learn to promote products on social platforms.",
        lessons: [
          "Introduction to social media ads",
          "Facebook and Instagram advertising",
          "TikTok advertising fundamentals",
          "Measuring advertising performance"
        ]
      },
      {
        title: "Search Engine Marketing",
        description: "Understand how people discover businesses online.",
        lessons: [
          "Introduction to SEO",
          "Keyword research",
          "On-page SEO fundamentals",
          "Introduction to Google Ads"
        ]
      },
      {
        title: "Marketing Campaigns",
        description: "Plan and execute marketing campaigns.",
        lessons: [
          "Setting campaign objectives",
          "Creating advertising creatives",
          "Understanding marketing budgets",
          "Evaluating campaign results"
        ]
      }
    ]
  },

  // 7. MAKING MONEY ONLINE
  {
    id: "making-money-online",
    title: "Making Money Online",
    category: "Business",
    icon: "💰",
    color: "#38a887",
    description: "Explore legitimate online income models, digital products, freelancing and internet businesses.",
    modules: [
      {
        title: "Understanding Online Income",
        description: "Learn how online businesses generate revenue.",
        lessons: [
          "The online business ecosystem",
          "Active and passive income explained",
          "Choosing an online income model",
          "Avoiding online scams"
        ]
      },
      {
        title: "Freelancing",
        description: "Turn useful skills into paid services.",
        lessons: [
          "What is freelancing?",
          "Choosing a profitable skill",
          "Creating a professional portfolio",
          "Finding and serving clients"
        ]
      },
      {
        title: "Digital Products",
        description: "Create products that can be sold online.",
        lessons: [
          "Understanding digital products",
          "Creating ebooks and guides",
          "Selling templates and resources",
          "Pricing and delivering products"
        ]
      },
      {
        title: "Building an Online Business",
        description: "Develop a sustainable online business.",
        lessons: [
          "Finding profitable problems to solve",
          "Validating business ideas",
          "Building an online presence",
          "Managing revenue and expenses"
        ]
      }
    ]
  },

  // 8. YOUTUBE BUSINESS
  {
    id: "youtube-business",
    title: "YouTube Business & Audience Building",
    category: "Digital Business",
    icon: "▶️",
    color: "#e94b4b",
    description: "Build a YouTube channel, understand analytics and develop a sustainable creator business.",
    modules: [
      {
        title: "Starting a YouTube Channel",
        description: "Build the foundation of your channel.",
        lessons: [
          "Understanding YouTube",
          "Choosing a profitable niche",
          "Creating channel branding",
          "Setting up your channel"
        ]
      },
      {
        title: "Video Strategy",
        description: "Plan videos that attract and retain viewers.",
        lessons: [
          "Finding video ideas",
          "Writing clickable titles",
          "Creating effective thumbnails",
          "Understanding audience retention"
        ]
      },
      {
        title: "YouTube Analytics",
        description: "Use data to improve your channel.",
        lessons: [
          "Understanding YouTube Studio",
          "Impressions and click-through rate",
          "Watch time and audience retention",
          "Using analytics to improve content"
        ]
      },
      {
        title: "YouTube Monetization",
        description: "Understand how creators earn money.",
        lessons: [
          "YouTube Partner Program basics",
          "Monetization eligibility",
          "Advertising revenue explained",
          "Other creator income opportunities"
        ]
      }
    ]
  },

  // 9. LIVE STREAMING
  {
    id: "live-streaming",
    title: "Live Streaming & Broadcasting",
    category: "Media",
    icon: "🔴",
    color: "#d65a83",
    description: "Learn to broadcast live, engage audiences and develop a professional streaming setup.",
    modules: [
      {
        title: "Streaming Fundamentals",
        description: "Understand live broadcasting.",
        lessons: [
          "What is live streaming?",
          "Choosing a streaming platform",
          "Understanding internet requirements",
          "Planning a live broadcast"
        ]
      },
      {
        title: "Streaming Setup",
        description: "Prepare your equipment and software.",
        lessons: [
          "Choosing a microphone and camera",
          "Lighting your streaming space",
          "Setting up OBS Studio",
          "Creating a professional stream layout"
        ]
      },
      {
        title: "Live Presentation",
        description: "Become confident in front of an audience.",
        lessons: [
          "Planning live sessions",
          "Speaking confidently on camera",
          "Managing live comments",
          "Keeping viewers engaged"
        ]
      },
      {
        title: "Streaming Growth",
        description: "Build an audience and explore monetization.",
        lessons: [
          "Promoting live sessions",
          "Growing a streaming community",
          "Understanding gifts and subscriptions",
          "Building streaming income responsibly"
        ]
      }
    ]
  },

  // 10. WEBSITE DEVELOPMENT
  {
    id: "web-development",
    title: "Website Development & Coding",
    category: "Technology",
    icon: "💻",
    color: "#508ce3",
    description: "Learn how websites work and build your own digital projects using code.",
    modules: [
      {
        title: "Web Development Fundamentals",
        description: "Understand how websites are built.",
        lessons: [
          "How the internet works",
          "Frontend and backend explained",
          "Introduction to HTML",
          "Understanding website structure"
        ]
      },
      {
        title: "CSS & Website Design",
        description: "Make websites attractive and responsive.",
        lessons: [
          "Introduction to CSS",
          "Colours and typography",
          "Layouts using Flexbox and Grid",
          "Responsive website design"
        ]
      },
      {
        title: "JavaScript",
        description: "Make websites interactive.",
        lessons: [
          "JavaScript fundamentals",
          "Variables and functions",
          "Events and user interactions",
          "Working with website data"
        ]
      },
      {
        title: "Building Real Projects",
        description: "Apply your knowledge to real websites.",
        lessons: [
          "Building a personal portfolio",
          "Creating a landing page",
          "Building an interactive website",
          "Publishing a website online"
        ]
      }
    ]
  },

  // 11. CYBERSECURITY
  {
    id: "cybersecurity",
    title: "Cybersecurity & Digital Safety",
    category: "Technology",
    icon: "🔐",
    color: "#4776b9",
    description: "Understand digital security, protect systems and learn ethical cybersecurity practices.",
    modules: [
      {
        title: "Cybersecurity Fundamentals",
        description: "Understand digital threats and protection.",
        lessons: [
          "What is cybersecurity?",
          "Common cyber threats",
          "Understanding malware and phishing",
          "The importance of digital security"
        ]
      },
      {
        title: "Network Security",
        description: "Learn the basics of secure networks.",
        lessons: [
          "Understanding computer networks",
          "IP addresses and ports",
          "Firewalls and network protection",
          "Secure Wi-Fi practices"
        ]
      },
      {
        title: "Ethical Hacking Fundamentals",
        description: "Understand authorized security testing.",
        lessons: [
          "What is ethical hacking?",
          "Understanding legal authorization",
          "Introduction to Linux",
          "Learning basic security testing concepts"
        ]
      },
      {
        title: "Security Careers & Practice",
        description: "Explore practical learning and career paths.",
        lessons: [
          "Introduction to security laboratories",
          "Using beginner cybersecurity platforms",
          "Documenting security findings",
          "Building a cybersecurity learning portfolio"
        ]
      }
    ]
  },

  // 12. BUSINESS & ENTREPRENEURSHIP
  {
    id: "entrepreneurship",
    title: "Business & Entrepreneurship",
    category: "Business",
    icon: "🚀",
    color: "#d88a4b",
    description: "Learn business thinking, opportunity discovery, strategy and sustainable entrepreneurship.",
    modules: [
      {
        title: "Entrepreneurship Fundamentals",
        description: "Understand how businesses are created.",
        lessons: [
          "What is entrepreneurship?",
          "Identifying business opportunities",
          "Solving customer problems",
          "Understanding business models"
        ]
      },
      {
        title: "Business Planning",
        description: "Turn an idea into a structured plan.",
        lessons: [
          "Writing a business plan",
          "Market research",
          "Competitor analysis",
          "Setting business goals"
        ]
      },
      {
        title: "Sales & Customer Management",
        description: "Learn how to attract and serve customers.",
        lessons: [
          "Understanding customer needs",
          "Sales fundamentals",
          "Customer service",
          "Building customer loyalty"
        ]
      },
      {
        title: "Business Finance",
        description: "Understand the money behind a business.",
        lessons: [
          "Revenue and expenses",
          "Profit and cash flow",
          "Pricing products and services",
          "Basic financial planning"
        ]
      }
    ]
  },

  // 13. HUMAN PSYCHOLOGY
  {
    id: "human-psychology",
    title: "Human Psychology & Consumer Behaviour",
    category: "Knowledge",
    icon: "🧠",
    color: "#9468cf",
    description: "Understand human behaviour, decision-making, attention and ethical persuasion.",
    modules: [
      {
        title: "Psychology Fundamentals",
        description: "Explore how people think and behave.",
        lessons: [
          "Introduction to psychology",
          "How human memory works",
          "Emotions and behaviour",
          "Understanding motivation"
        ]
      },
      {
        title: "Consumer Behaviour",
        description: "Understand why people buy products.",
        lessons: [
          "How consumers make decisions",
          "Customer needs and desires",
          "Brand perception",
          "Factors influencing purchasing"
        ]
      },
      {
        title: "Communication & Persuasion",
        description: "Develop effective communication skills.",
        lessons: [
          "Principles of communication",
          "Understanding body language",
          "Ethical persuasion techniques",
          "Building trust and credibility"
        ]
      },
      {
        title: "Psychology in Business",
        description: "Apply psychology responsibly in business.",
        lessons: [
          "Attention and marketing",
          "Understanding customer experiences",
          "Decision-making in business",
          "Ethical applications of psychology"
        ]
      }
    ]
  },

  // 14. FINANCIAL LITERACY
  {
    id: "financial-literacy",
    title: "Financial Literacy & Wealth Building",
    category: "Business",
    icon: "📊",
    color: "#3ba58b",
    description: "Learn money management, budgeting, saving, investing fundamentals and financial discipline.",
    modules: [
      {
        title: "Money Fundamentals",
        description: "Understand personal finance.",
        lessons: [
          "Understanding money",
          "Income and expenses",
          "Needs versus wants",
          "Developing financial discipline"
        ]
      },
      {
        title: "Budgeting & Saving",
        description: "Build healthy money habits.",
        lessons: [
          "Creating a personal budget",
          "Building an emergency fund",
          "Saving consistently",
          "Managing financial responsibilities"
        ]
      },
      {
        title: "Investing Fundamentals",
        description: "Understand the basics of investing.",
        lessons: [
          "What is investing?",
          "Risk and return",
          "Understanding stocks and bonds",
          "Diversification and long-term thinking"
        ]
      },
      {
        title: "Building Financial Stability",
        description: "Develop a long-term financial plan.",
        lessons: [
          "Setting financial goals",
          "Understanding inflation",
          "Avoiding financial scams",
          "Creating a personal wealth plan"
        ]
      }
    ]
  },

  // 15. PRODUCTIVITY & PERSONAL DEVELOPMENT
  {
    id: "personal-development",
    title: "Productivity & Personal Development",
    category: "Personal Growth",
    icon: "🎯",
    color: "#d19b43",
    description: "Develop discipline, communication, time management and the habits needed for lifelong learning.",
    modules: [
      {
        title: "Personal Effectiveness",
        description: "Understand how to improve yourself.",
        lessons: [
          "Understanding personal growth",
          "Identifying strengths and weaknesses",
          "Developing self-awareness",
          "Setting meaningful goals"
        ]
      },
      {
        title: "Time Management",
        description: "Learn to use your time effectively.",
        lessons: [
          "Understanding time management",
          "Prioritization techniques",
          "Planning your day",
          "Overcoming procrastination"
        ]
      },
      {
        title: "Communication Skills",
        description: "Become a better communicator.",
        lessons: [
          "Effective communication",
          "Public speaking fundamentals",
          "Listening and understanding",
          "Professional communication"
        ]
      },
      {
        title: "Learning & Discipline",
        description: "Build habits that support long-term progress.",
        lessons: [
          "Developing consistency",
          "Building productive habits",
          "Learning difficult skills",
          "Creating a personal development plan"
        ]
      }
    ]
  },

];

/* ==========================================
   PART 3: INTERACTIVE LEARNING ENGINE
   ========================================== */

const $ = (selector) => document.querySelector(selector);

const schoolGrid = $("#schoolGrid");
const schoolSearch = $("#schoolSearch");
const lessonViewer = $("#lessonViewer");
const menuButton = $("#menu");
const mainNav = $("#sidebar");

// ---------- PROGRESS STORAGE ----------

function loadProgress() {
  try {
    const saved = localStorage.getItem(JozzyAcademy.storageKey);
    if (saved) {
      const data = JSON.parse(saved);

      JozzyAcademy.progress.completed =
        Array.isArray(data.completed) ? data.completed : [];

      JozzyAcademy.progress.quizScores =
        data.quizScores || {};

      JozzyAcademy.progress.lastLesson =
        data.lastLesson || null;
    }
  } catch (error) {
    console.warn("Progress could not be loaded:", error);
  }
}

function saveProgress() {
  try {
    localStorage.setItem(
      JozzyAcademy.storageKey,
      JSON.stringify(JozzyAcademy.progress)
    );
  } catch (error) {
    console.warn("Progress could not be saved:", error);
  }
}

function getLessonId(schoolIndex, moduleIndex, lessonIndex) {
  return `${schoolIndex}-${moduleIndex}-${lessonIndex}`;
}

function getTotalLessons() {
  return schools.reduce((total, school) => {
    return total + school.modules.reduce((moduleTotal, module) => {
      return moduleTotal + module.lessons.length;
    }, 0);
  }, 0);
}

function updateProgress() {
  const total = getTotalLessons();
  const completed = JozzyAcademy.progress.completed.length;
  const percentage = total
    ? Math.round((completed / total) * 100)
    : 0;

  const percentageElement = $("#progressPercentage");
  const progressElement = $("#overallProgress");
  const completedElement = $("#completedCount");

  if (percentageElement) {
    percentageElement.textContent = `${percentage}%`;
  }

  if (completedElement) {
    completedElement.textContent = completed;
  }

  if (progressElement) {
    progressElement.style.width = `${percentage}%`;
    progressElement.setAttribute("aria-valuenow", percentage);
    progressElement.setAttribute("aria-valuemax", "100");
  }
}

// ---------- SAFE TEXT ----------

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// ---------- SCHOOL CARDS ----------

function renderSchools(searchTerm = "") {
  if (!schoolGrid) return;

  const term = searchTerm.toLowerCase().trim();

  const filtered = schools
    .map((school, index) => ({ school, index }))
    .filter(({ school }) => {
      const searchable = [
        school.title,
        school.description,
        school.category,
        ...school.modules.map(module => module.title),
        ...school.modules.flatMap(module => module.lessons)
      ].join(" ").toLowerCase();

      return searchable.includes(term);
    });

  if (!filtered.length) {
    schoolGrid.innerHTML = `
      <div class="empty-search">
        <h3>No learning school found</h3>
        <p>Try another search term or explore all schools.</p>
      </div>
    `;
    return;
  }

  schoolGrid.innerHTML = filtered.map(({ school, index }) => {
    const moduleCount = school.modules.length;
    const lessonCount = school.modules.reduce(
      (total, module) => total + module.lessons.length,
      0
    );

    const completedCount = school.modules.reduce(
      (total, module, moduleIndex) => {
        return total + module.lessons.filter((lesson, lessonIndex) => {
          return JozzyAcademy.progress.completed.includes(
            getLessonId(index, moduleIndex, lessonIndex)
          );
        }).length;
      },
      0
    );

    const schoolProgress = Math.round(
      (completedCount / lessonCount) * 100
    );

    return `
      <article class="card" style="--school-color:${school.color}">
        <div class="emoji">${school.icon}</div>

        <span class="school-category">
          ${escapeHTML(school.category)}
        </span>

        <h3>${escapeHTML(school.title)}</h3>

        <p>${escapeHTML(school.description)}</p>

        <div class="school-meta">
          <span>${moduleCount} Modules</span>
          <span>${lessonCount} Lessons</span>
        </div>

        <div class="school-progress">
          <div class="school-progress-track">
            <div
              class="school-progress-fill"
              style="width:${schoolProgress}%;background:${school.color}"
            ></div>
          </div>
          <small>${schoolProgress}% completed</small>
        </div>

        <button
          class="school-toggle"
          type="button"
          aria-expanded="false"
          data-school="${index}"
        >
          Explore School <span>＋</span>
        </button>

        <div class="school-modules" hidden>
          ${school.modules.map((module, moduleIndex) => `
            <div class="module-block">
              <h4>
                Module ${moduleIndex + 1}: ${escapeHTML(module.title)}
              </h4>

              <p>${escapeHTML(module.description)}</p>

              <div class="module-lessons">
                ${module.lessons.map((lesson, lessonIndex) => {
                  const id = getLessonId(index, moduleIndex, lessonIndex);
                  const done = JozzyAcademy.progress.completed.includes(id);

                  return `
                    <button
                      class="module-link"
                      type="button"
                      data-school="${index}"
                      data-module="${moduleIndex}"
                      data-lesson="${lessonIndex}"
                    >
                      <span>${done ? "✓" : "○"}</span>
                      ${escapeHTML(lesson)}
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </article>
    `;
  }).join("");
}

// ---------- LESSON RESOURCES ----------

const resources = [
  {
    name: "ChatGPT",
    description: "AI assistant for research, writing and learning.",
    url: "https://chatgpt.com/"
  },
  {
    name: "Google Gemini",
    description: "AI assistant for ideas and productivity.",
    url: "https://gemini.google.com/"
  },
  {
    name: "Canva",
    description: "Graphic design and visual content creation.",
    url: "https://www.canva.com/"
  },
  {
    name: "CapCut",
    description: "Video editing for creators.",
    url: "https://www.capcut.com/"
  },
  {
    name: "Google Flow",
    description: "AI filmmaking and video creation.",
    url: "https://labs.google/flow/about"
  },
  {
    name: "freeCodeCamp",
    description: "Free programming and web development lessons.",
    url: "https://www.freecodecamp.org/"
  },
  {
    name: "Cisco Skills for All",
    description: "Free cybersecurity and networking courses.",
    url: "https://skillsforall.com/"
  },
  {
    name: "OBS Studio",
    description: "Free live-streaming and recording software.",
    url: "https://obsproject.com/"
  },
  {
    name: "YouTube Studio",
    description: "Manage your channel and study performance.",
    url: "https://studio.youtube.com/"
  }
];

// ---------- LESSON CONTENT ----------


function createLessonContent(school, module, lesson) {
  const schoolId = school.id;
  const schoolName = school.title || school.name || "Jozzy Academy";
  const moduleName = module.title || module.name || "Learning Module";
  const lessonName =
    typeof lesson === "string"
      ? lesson
      : lesson.title || lesson.name || "New Lesson";

  const profiles = {
    "artificial-intelligence": {
      intro: "Understand artificial intelligence and learn how to use AI tools to solve real-world problems.",
      concepts: [
        "What artificial intelligence means and how it works.",
        "The difference between AI, machine learning and automation.",
        "How to choose the right AI tool for a particular task."
      ],
      workflow: [
        "Identify a task that could benefit from AI.",
        "Choose an appropriate AI tool.",
        "Give the tool clear instructions and context.",
        "Review its output and correct any mistakes.",
        "Apply the improved result to your task."
      ],
      project: "Use an AI assistant to research a topic, organise the information and produce a useful final document.",
      resources: [
        ["ChatGPT", "https://chatgpt.com/"],
        ["Google Gemini", "https://gemini.google.com/"],
        ["Microsoft Learn AI", "https://learn.microsoft.com/ai/"]
      ]
    },

    "ai-storytelling": {
      intro: "Learn to create compelling stories using AI writing, image generation and video production tools.",
      concepts: [
        "Story structure, conflict, characters and resolution.",
        "Writing prompts that produce consistent characters.",
        "Creating scenes, images, narration and animation.",
        "Maintaining visual and narrative continuity."
      ],
      workflow: [
        "Develop a story idea and central message.",
        "Create your characters and describe their appearances.",
        "Divide the story into scenes.",
        "Write detailed image and video prompts.",
        "Generate visuals and assemble the scenes.",
        "Add narration, sound effects and editing."
      ],
      project: "Create a short animated story with a beginning, conflict and satisfying ending.",
      resources: [
        ["Google Flow", "https://labs.google/fx/"],
        ["Canva", "https://www.canva.com/"],
        ["CapCut", "https://www.capcut.com/"]
      ]
    },

    "graphic-design": {
      intro: "Learn visual communication and how to create professional designs for brands, businesses and social media.",
      concepts: [
        "Colour theory and colour combinations.",
        "Typography, spacing and visual hierarchy.",
        "Composition, alignment and contrast.",
        "Brand identity and design consistency."
      ],
      workflow: [
        "Identify the purpose and audience of the design.",
        "Choose a suitable canvas size.",
        "Select complementary colours and fonts.",
        "Arrange text and images clearly.",
        "Review spacing and readability.",
        "Export the design in the correct format."
      ],
      project: "Design a professional promotional flyer for a fictional business.",
      resources: [
        ["Canva", "https://www.canva.com/"],
        ["Adobe Express", "https://www.adobe.com/express/"],
        ["Google Fonts", "https://fonts.google.com/"]
      ]
    },

    "video-editing": {
      intro: "Develop practical video editing skills, from organising footage to producing polished videos.",
      concepts: [
        "Video timelines, tracks and editing tools.",
        "Cuts, transitions and pacing.",
        "Audio balancing and sound effects.",
        "Colour correction and export settings."
      ],
      workflow: [
        "Import and organise your footage.",
        "Arrange clips in the correct sequence.",
        "Remove unnecessary sections.",
        "Add titles, music and sound effects.",
        "Adjust colour and audio levels.",
        "Export and review the final video."
      ],
      project: "Edit a one-minute video with an opening, main content, background music and closing.",
      resources: [
        ["CapCut", "https://www.capcut.com/"],
        ["DaVinci Resolve", "https://www.blackmagicdesign.com/products/davinciresolve"],
        ["Adobe Premiere", "https://www.adobe.com/products/premiere.html"]
      ]
    },

    "content-creation": {
      intro: "Learn to plan, create and publish valuable content that attracts and retains an audience.",
      concepts: [
        "Content niches and target audiences.",
        "Content pillars and content calendars.",
        "Hooks, storytelling and audience retention.",
        "Repurposing content across platforms."
      ],
      workflow: [
        "Choose your content niche.",
        "Identify your ideal audience.",
        "Develop content ideas.",
        "Write a strong opening hook.",
        "Create and edit your content.",
        "Publish and study audience responses."
      ],
      project: "Create a seven-day content calendar for a chosen niche.",
      resources: [
        ["Canva", "https://www.canva.com/"],
        ["YouTube Studio", "https://studio.youtube.com/"],
        ["TikTok Creative Center", "https://ads.tiktok.com/business/creativecenter/"]
      ]
    },

    "digital-marketing": {
      intro: "Understand how businesses attract customers, promote products and measure marketing performance online.",
      concepts: [
        "Target audiences and customer journeys.",
        "Search engine optimisation.",
        "Social media marketing.",
        "Email marketing and advertising.",
        "Marketing analytics and conversion."
      ],
      workflow: [
        "Choose a product or service to promote.",
        "Research its ideal customers.",
        "Select suitable marketing channels.",
        "Create a campaign message.",
        "Publish the campaign.",
        "Measure results and improve performance."
      ],
      project: "Develop a basic digital marketing campaign for a small business.",
      resources: [
        ["Google Skillshop", "https://skillshop.withgoogle.com/"],
        ["Meta Blueprint", "https://www.facebook.com/business/learn"],
        ["HubSpot Academy", "https://academy.hubspot.com/"]
      ]
    },

    "making-money-online": {
      intro: "Explore legitimate online income models and learn how to turn useful skills into valuable services or products.",
      concepts: [
        "Freelancing and selling digital services.",
        "Digital products and online stores.",
        "Affiliate marketing and commissions.",
        "Building trust and finding customers.",
        "Income, expenses and business sustainability."
      ],
      workflow: [
        "Identify a useful skill or product.",
        "Choose an appropriate income model.",
        "Define the customer you want to serve.",
        "Create an offer with clear value.",
        "Find potential customers.",
        "Deliver quality work and collect feedback."
      ],
      project: "Create a simple online business plan with one income model, target audience and customer acquisition strategy.",
      resources: [
        ["Fiverr", "https://www.fiverr.com/"],
        ["Upwork", "https://www.upwork.com/"],
        ["Payhip", "https://payhip.com/"]
      ]
    },

    "youtube-business": {
      intro: "Learn how to build and manage a YouTube channel as a long-term content business.",
      concepts: [
        "Choosing a profitable and sustainable niche.",
        "Channel branding and positioning.",
        "Titles, thumbnails and video packaging.",
        "Audience retention and analytics.",
        "YouTube monetisation policies."
      ],
      workflow: [
        "Choose a channel niche.",
        "Research your intended audience.",
        "Create channel branding.",
        "Plan and produce quality videos.",
        "Write compelling titles and descriptions.",
        "Study analytics and improve future uploads."
      ],
      project: "Develop a YouTube channel plan containing its niche, branding, ten video ideas and publishing schedule.",
      resources: [
        ["YouTube Studio", "https://studio.youtube.com/"],
        ["YouTube Creator Academy", "https://creatoracademy.youtube.com/"],
        ["Canva", "https://www.canva.com/"]
      ]
    },

    "live-streaming": {
      intro: "Learn how to plan, produce and manage engaging live broadcasts.",
      concepts: [
        "Streaming equipment and internet requirements.",
        "Broadcast layouts and scenes.",
        "Audio, lighting and camera positioning.",
        "Audience interaction and moderation.",
        "Stream scheduling and monetisation."
      ],
      workflow: [
        "Choose a streaming platform.",
        "Prepare your equipment and internet connection.",
        "Set up your streaming software.",
        "Test your microphone and camera.",
        "Prepare your broadcast content.",
        "Go live and interact with viewers."
      ],
      project: "Set up and record a short practice livestream with an opening, main segment and closing.",
      resources: [
        ["OBS Studio", "https://obsproject.com/"],
        ["YouTube Live", "https://www.youtube.com/"],
        ["Twitch Creator Camp", "https://www.twitch.tv/creatorcamp/"]
      ]
    },

    "web-development": {
      intro: "Learn how websites are planned, designed and built using modern web technologies.",
      concepts: [
        "HTML structure and semantic elements.",
        "CSS styling and responsive layouts.",
        "JavaScript and interactive behaviour.",
        "Website hosting and deployment.",
        "Testing and debugging."
      ],
      workflow: [
        "Plan the purpose and structure of the website.",
        "Create the HTML content.",
        "Style the website with CSS.",
        "Add functionality using JavaScript.",
        "Test the website on different screen sizes.",
        "Publish it using a hosting service."
      ],
      project: "Build a responsive personal portfolio website with an introduction, skills and contact section.",
      resources: [
        ["freeCodeCamp", "https://www.freecodecamp.org/"],
        ["MDN Web Docs", "https://developer.mozilla.org/"],
        ["GitHub", "https://github.com/"]
      ]
    },

    "cybersecurity": {
      intro: "Learn how computers, networks, applications and personal information are protected from digital threats.",
      concepts: [
        "Cybersecurity principles and terminology.",
        "Common online threats and attack methods.",
        "Passwords, authentication and access control.",
        "Network security and safe browsing.",
        "Ethical hacking and responsible disclosure."
      ],
      workflow: [
        "Identify the system or information being protected.",
        "Understand possible security risks.",
        "Apply strong authentication practices.",
        "Keep software and systems updated.",
        "Monitor for suspicious activity.",
        "Document and report security issues responsibly."
      ],
      project: "Create a personal cybersecurity checklist covering passwords, device security, backups and phishing awareness.",
      resources: [
        ["Cisco Skills for All", "https://skillsforall.com/"],
        ["TryHackMe", "https://tryhackme.com/"],
        ["OWASP", "https://owasp.org/"]
      ]
    },

    "entrepreneurship": {
      intro: "Develop the knowledge needed to identify opportunities, build businesses and manage business growth.",
      concepts: [
        "Identifying problems and business opportunities.",
        "Market research and customer validation.",
        "Business models and value propositions.",
        "Operations, marketing and customer service.",
        "Business growth and risk management."
      ],
      workflow: [
        "Identify a problem people need solved.",
        "Research potential customers.",
        "Develop a solution.",
        "Calculate basic startup costs.",
        "Test the business idea.",
        "Improve the offer using customer feedback."
      ],
      project: "Prepare a business model for a small business, including its customers, product, costs and revenue.",
      resources: [
        ["SBA Learning", "https://www.sba.gov/"],
        ["HubSpot Academy", "https://academy.hubspot.com/"],
        ["Canva", "https://www.canva.com/"]
      ]
    },

    "human-psychology": {
      intro: "Explore human behaviour, emotions, motivation, memory and the factors that influence decision-making.",
      concepts: [
        "Introduction to psychological principles.",
        "Learning, memory and attention.",
        "Emotions and motivation.",
        "Social behaviour and communication.",
        "Critical thinking about psychological claims."
      ],
      workflow: [
        "Identify the behaviour being studied.",
        "Describe the situation objectively.",
        "Consider possible psychological explanations.",
        "Examine evidence rather than assumptions.",
        "Compare different explanations.",
        "Summarise what the evidence supports."
      ],
      project: "Observe a common everyday behaviour and write a short evidence-based explanation of possible influencing factors.",
      resources: [
        ["OpenStax Psychology", "https://openstax.org/details/books/psychology-2e"],
        ["APA", "https://www.apa.org/"],
        ["Simply Psychology", "https://www.simplypsychology.org/"]
      ]
    },

    "financial-literacy": {
      intro: "Learn how to manage money, understand financial decisions and build healthier financial habits.",
      concepts: [
        "Income, expenses and budgeting.",
        "Saving and emergency funds.",
        "Interest, borrowing and debt.",
        "Investing fundamentals and risk.",
        "Financial goals and planning."
      ],
      workflow: [
        "Calculate your available income.",
        "List and categorise your expenses.",
        "Create a realistic budget.",
        "Set a savings target.",
        "Understand the risks before borrowing or investing.",
        "Review your financial progress regularly."
      ],
      project: "Create a monthly sample budget showing income, expenses, savings and financial goals.",
      resources: [
        ["Khan Academy Finance", "https://www.khanacademy.org/college-careers-more/personal-finance"],
        ["Investopedia", "https://www.investopedia.com/"],
        ["Central Bank of Nigeria", "https://www.cbn.gov.ng/"]
      ]
    },

    "personal-development": {
      intro: "Build practical habits that improve learning, productivity, communication and personal effectiveness.",
      concepts: [
        "Goal setting and personal direction.",
        "Time management and prioritisation.",
        "Discipline and habit formation.",
        "Communication and problem-solving.",
        "Reflection and continuous improvement."
      ],
      workflow: [
        "Identify an area you want to improve.",
        "Set a clear and measurable goal.",
        "Break the goal into manageable actions.",
        "Create a realistic daily routine.",
        "Track your progress.",
        "Review your results and make adjustments."
      ],
      project: "Create a 30-day personal development plan with measurable weekly goals.",
      resources: [
        ["Coursera", "https://www.coursera.org/"],
        ["Khan Academy", "https://www.khanacademy.org/"],
        ["Notion", "https://www.notion.com/"]
      ]
    }
  };

  const profile = profiles[schoolId] || {
    intro: "Develop practical knowledge and skills through structured learning and hands-on exercises.",
    concepts: [
      "Understand the foundations of this subject.",
      "Learn important terms and principles.",
      "Explore real-world applications."
    ],
    workflow: [
      "Understand the lesson objective.",
      "Study the important concepts.",
      "Follow a practical example.",
      "Complete the exercise.",
      "Review your results."
    ],
    project: "Create a practical example demonstrating what you learned.",
    resources: [
      ["Google Search", "https://www.google.com/"],
      ["Khan Academy", "https://www.khanacademy.org/"]
    ]
  };

  const escapeHTML = value =>
    String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);

  const listHTML = items =>
    items.map(item => `<li>${escapeHTML(item)}</li>`).join("");

  const resourcesHTML = profile.resources.map(resource => `
    <a class="resource-link"
       href="${escapeHTML(resource[1])}"
       target="_blank"
       rel="noopener noreferrer">
       ${escapeHTML(resource[0])} ↗
    </a>
  `).join("");

  return `
    <div class="lesson-content">

      <p class="eyebrow">JOZZY ACADEMY · CLASSROOM</p>

      <h2>${escapeHTML(lessonName)}</h2>

      <p><strong>School:</strong> ${escapeHTML(schoolName)}</p>
      <p><strong>Module:</strong> ${escapeHTML(moduleName)}</p>

      <section class="lesson-section">
        <h3>1. Introduction</h3>
        <p>${escapeHTML(profile.intro)}</p>
        <p>
          In this lesson, we will focus on
          <strong>${escapeHTML(lessonName)}</strong>.
          You will learn the important ideas and how to apply
          them in practical situations.
        </p>
      </section>

      <section class="lesson-section">
        <h3>2. What you will learn</h3>
        <ul>${listHTML(profile.concepts)}</ul>
      </section>

      <section class="lesson-section">
        <h3>3. Understanding the topic</h3>
        <p>
          Start by understanding the meaning of the topic.
          Identify its important principles, how they work
          and why they matter in real-world situations.
        </p>
        <p>
          Connect the ideas to the examples in this lesson.
          Do not rush through unfamiliar terms. Research them
          and make notes in your own words.
        </p>
      </section>

      <section class="lesson-section">
        <h3>4. Practical step-by-step guide</h3>
        <ol>${listHTML(profile.workflow)}</ol>
      </section>

      <section class="lesson-section">
        <h3>5. Your practical assignment</h3>
        <p>${escapeHTML(profile.project)}</p>
        <p>
          Complete the task yourself. Save your work so you
          can compare it with your future projects.
        </p>
      </section>

      <section class="lesson-section">
        <h3>6. Recommended learning resources</h3>
        <p>Use these resources to explore the subject further:</p>
        <div class="resource-list">
          ${resourcesHTML}
        </div>
      </section>

      <section class="lesson-section">
        <h3>7. Before you continue</h3>
        <ul>
          <li>Can you explain the main idea in your own words?</li>
          <li>Can you identify a real-world application?</li>
          <li>Have you attempted the practical assignment?</li>
          <li>What would you like to understand better?</li>
        </ul>
      </section>

    </div>
  `;
}

/* ==========================================
   CREATE SCHOOL QUIZ DISPLAY
   ========================================== */

function createQuizMarkup(school) {
  const questions = getSchoolQuiz(school.id);
  const question = questions[0];

  if (!question) {
    return `
      <section class="lesson-quiz">
        <h3>Lesson Assessment</h3>
        <p>No assessment is available yet.</p>
      </section>
    `;
  }

  const optionsHTML = question.options.map((option, index) => `
    <button
      type="button"
      class="quiz-option"
      data-quiz-choice="${index}"
    >
      ${escapeHTML(option)}
    </button>
  `).join("");

  return `
    <section
      class="lesson-quiz"
      data-quiz-school="${escapeHTML(school.id)}"
    >
      <h3>Test Your Knowledge</h3>

      <p class="quiz-question">
        ${escapeHTML(question.question)}
      </p>

      <div class="quiz-options">
        ${optionsHTML}
      </div>

      <p class="quiz-feedback" aria-live="polite"></p>
    </section>
  `;
}

/* ==========================================
   JOZZY ACADEMY — SCHOOL QUIZ BANK
   PART 3: SUBJECT-SPECIFIC ASSESSMENTS
   ========================================== */

const JozzyQuizBank = {
  "artificial-intelligence": [
    {
      question: "What is the main purpose of artificial intelligence?",
      options: [
        "To enable machines to perform tasks that normally require human intelligence",
        "To replace every computer",
        "To increase internet speed",
        "To store electricity"
      ],
      answer: 0,
      explanation: "AI enables computer systems to perform tasks such as learning, recognising patterns, generating content and solving problems."
    }
  ],

  "ai-storytelling": [
    {
      question: "Why is character consistency important in AI storytelling?",
      options: [
        "It makes every scene shorter",
        "It keeps a character's appearance recognisable across scenes",
        "It removes the need for a storyline",
        "It automatically adds background music"
      ],
      answer: 1,
      explanation: "Consistent character descriptions help maintain the same appearance across different generated scenes."
    }
  ],

  "graphic-design": [
    {
      question: "What is visual hierarchy in graphic design?",
      options: [
        "Making every element the same size",
        "Using only one colour",
        "Arranging elements to guide the viewer's attention",
        "Removing all images"
      ],
      answer: 2,
      explanation: "Visual hierarchy helps viewers understand what to notice first, second and third in a design."
    }
  ],

  "video-editing": [
    {
      question: "What is the purpose of a video timeline?",
      options: [
        "To arrange and organise clips over time",
        "To increase camera resolution",
        "To create an internet connection",
        "To charge a camera"
      ],
      answer: 0,
      explanation: "The timeline allows editors to arrange clips, audio, titles and effects in the correct sequence."
    }
  ],

  "content-creation": [
    {
      question: "What is a content niche?",
      options: [
        "A video editing application",
        "A specific subject area or audience a creator focuses on",
        "A type of camera",
        "A social media password"
      ],
      answer: 1,
      explanation: "A niche gives a creator a clear subject focus and helps attract an interested audience."
    }
  ],

  "digital-marketing": [
    {
      question: "What does SEO stand for?",
      options: [
        "Social Engagement Operation",
        "Search Engine Optimisation",
        "System Editing Option",
        "Sales Email Organisation"
      ],
      answer: 1,
      explanation: "SEO means Search Engine Optimisation. It involves improving content and websites so they can appear more prominently in search results."
    }
  ],

  "making-money-online": [
    {
      question: "What is freelancing?",
      options: [
        "Working independently by offering services to clients",
        "Receiving money without providing value",
        "Buying a computer",
        "Posting pictures every day"
      ],
      answer: 0,
      explanation: "Freelancers offer their skills or services to clients, often working on individual projects or contracts."
    }
  ],

  "youtube-business": [
    {
      question: "What is the purpose of a YouTube thumbnail?",
      options: [
        "To edit the video's audio",
        "To replace the video description",
        "To give viewers a visual preview that encourages them to click",
        "To automatically monetise a channel"
      ],
      answer: 2,
      explanation: "A thumbnail helps communicate what a video is about and can influence whether viewers choose to watch."
    }
  ],

  "live-streaming": [
    {
      question: "What is OBS Studio commonly used for?",
      options: [
        "Creating bank accounts",
        "Recording and live-streaming video",
        "Designing websites only",
        "Writing computer viruses"
      ],
      answer: 1,
      explanation: "OBS Studio is software used to record video and produce live broadcasts."
    }
  ],

  "web-development": [
    {
      question: "What is HTML mainly used for?",
      options: [
        "Structuring content on web pages",
        "Editing audio",
        "Protecting a computer from viruses",
        "Managing bank transactions"
      ],
      answer: 0,
      explanation: "HTML provides the structure and meaning of content on a web page."
    }
  ],

  "cybersecurity": [
    {
      question: "Which of these is a strong cybersecurity practice?",
      options: [
        "Sharing passwords with friends",
        "Using the same password everywhere",
        "Using unique passwords and multi-factor authentication",
        "Ignoring software updates"
      ],
      answer: 2,
      explanation: "Unique passwords and multi-factor authentication make it harder for attackers to access accounts."
    }
  ],

  "entrepreneurship": [
    {
      question: "What should an entrepreneur investigate before launching a business?",
      options: [
        "Only the business logo",
        "Customer needs and market demand",
        "The owner's favourite colour",
        "The number of social media followers they have personally"
      ],
      answer: 1,
      explanation: "Understanding customers and market demand helps determine whether a business idea solves a real problem."
    }
  ],

  "human-psychology": [
    {
      question: "What does psychology study?",
      options: [
        "Only the human brain's physical structure",
        "The behaviour and mental processes of people",
        "Only financial markets",
        "The movement of planets"
      ],
      answer: 1,
      explanation: "Psychology is the scientific study of behaviour and mental processes."
    }
  ],

  "financial-literacy": [
    {
      question: "What is a budget?",
      options: [
        "A plan for managing income and expenses",
        "A type of bank card",
        "A loan agreement",
        "A business advertisement"
      ],
      answer: 0,
      explanation: "A budget helps you plan how money will be earned, spent and saved."
    }
  ],

  "personal-development": [
    {
      question: "What makes a goal easier to track?",
      options: [
        "Keeping it secret",
        "Making it extremely vague",
        "Making it specific and measurable",
        "Changing it every day"
      ],
      answer: 2,
      explanation: "Specific, measurable goals make it easier to monitor progress and identify what needs improvement."
    }
  ]
};

/* Retrieve the assessment for a school */

function getSchoolQuiz(schoolId) {
  return JozzyQuizBank[schoolId] || [];
}
/* ==========================================
   CREATE LESSON CONTENT
   ========================================== */

function createLessonContent(school, module, lesson) {
  const title = escapeHTML(lesson);
  const moduleTitle = escapeHTML(module.title);
  const schoolTitle = escapeHTML(school.title);

  return `
    <div class="lesson-content">

      <span class="lesson-label">
        ${escapeHTML(school.category || "JOZZY ACADEMY")}
      </span>

      <h2>${title}</h2>

      <p class="lesson-intro">
        Welcome to this lesson in ${schoolTitle}.
        This lesson will help you understand
        ${title.toLowerCase()} and how it connects
        to ${moduleTitle}.
      </p>

      <div class="lesson-section">
        <h3>What You Will Learn</h3>
        <p>
          In this lesson, you will explore the key ideas,
          concepts and practical knowledge related to
          ${title.toLowerCase()}.
        </p>
      </div>

      <div class="lesson-section">
        <h3>Understanding the Topic</h3>
        <p>
          Learning ${title.toLowerCase()} starts with
          understanding its basic principles. Take your
          time to study each idea and think about how
          you can apply it in real situations.
        </p>
      </div>

      <div class="lesson-section">
        <h3>Practical Application</h3>
        <p>
          Try to connect what you have learned to
          real-world examples. Practice is an important
          part of building confidence and improving
          your skills.
        </p>
      </div>

      <div class="lesson-tip">
        <strong>Learning Tip:</strong>
        Review the main ideas before taking the lesson
        assessment.
      </div>

    </div>
  `;
}

const JozzyQuizBank = {
  "artificial-intelligence": [
    {
      question: "What is the main purpose of artificial intelligence?",
      options: [
        "To enable machines to perform tasks that normally require human intelligence",
        "To replace every computer",
        "To increase internet speed",
        "To store electricity"
      ],
      answer: 0,
      explanation: "AI enables machines to perform tasks such as learning, recognising patterns and solving problems."
    },
    {
      question: "What is a prompt in AI?",
      options: [
        "A computer password",
        "An instruction or request given to an AI system",
        "A type of computer screen",
        "An internet connection"
      ],
      answer: 1,
      explanation: "A prompt tells an AI system what you want it to do."
    }
  ],

  "ai-storytelling": [
    {
      question: "Why is character consistency important?",
      options: [
        "It makes scenes shorter",
        "It keeps a character recognisable across scenes",
        "It removes the storyline",
        "It automatically adds music"
      ],
      answer: 1,
      explanation: "Consistent character descriptions help preserve the same appearance throughout a story."
    },
    {
      question: "What should a good story contain?",
      options: [
        "Only random conversations",
        "No characters",
        "Characters, conflict and resolution",
        "Only background music"
      ],
      answer: 2,
      explanation: "A compelling story usually has characters, a central conflict and a meaningful resolution."
    }
  ],

  "graphic-design": [
    {
      question: "What is visual hierarchy?",
      options: [
        "Making everything the same size",
        "Using only one colour",
        "Arranging elements to guide attention",
        "Removing all images"
      ],
      answer: 2,
      explanation: "Visual hierarchy guides viewers towards the most important information first."
    },
    {
      question: "What is typography?",
      options: [
        "The arrangement and styling of text",
        "The size of a computer",
        "A video transition",
        "A website hosting service"
      ],
      answer: 0,
      explanation: "Typography concerns how fonts and text are selected and arranged."
    }
  ],

  "video-editing": [
    {
      question: "What is a video timeline used for?",
      options: [
        "Increasing camera resolution",
        "Arranging clips and audio over time",
        "Charging a camera",
        "Connecting to Wi-Fi"
      ],
      answer: 1,
      explanation: "The timeline organises video clips, audio, titles and effects."
    },
    {
      question: "Why should an editor remove unnecessary footage?",
      options: [
        "To make the video confusing",
        "To reduce sound quality",
        "To improve pacing and keep viewers engaged",
        "To remove the story"
      ],
      answer: 2,
      explanation: "Removing unnecessary sections makes a video clearer and more engaging."
    }
  ],

  "content-creation": [
    {
      question: "What is a content niche?",
      options: [
        "A camera application",
        "A specific subject area or audience a creator focuses on",
        "A social media password",
        "A video file format"
      ],
      answer: 1,
      explanation: "A niche gives a creator a clear subject focus and helps attract an interested audience."
    },
    {
      question: "What is a content calendar?",
      options: [
        "A plan for organising and scheduling content",
        "A video filter",
        "A payment method",
        "A camera setting"
      ],
      answer: 0,
      explanation: "A content calendar helps creators plan what to publish and when."
    }
  ],

  "digital-marketing": [
    {
      question: "What does SEO stand for?",
      options: [
        "Social Engagement Operation",
        "Search Engine Optimisation",
        "System Editing Option",
        "Sales Email Organisation"
      ],
      answer: 1,
      explanation: "SEO improves websites and content so they can appear more prominently in search results."
    },
    {
      question: "What is a target audience?",
      options: [
        "Everyone on the internet",
        "A group of competitors",
        "The specific people a campaign aims to reach",
        "Only people who own computers"
      ],
      answer: 2,
      explanation: "A target audience is the group most likely to be interested in a product or service."
    }
  ],

  "making-money-online": [
    {
      question: "What is freelancing?",
      options: [
        "Offering services independently to clients",
        "Receiving money without providing value",
        "Buying a computer",
        "Posting pictures every day"
      ],
      answer: 0,
      explanation: "Freelancers sell their skills and services to clients, often through projects or contracts."
    },
    {
      question: "What is an important first step when selling a digital service?",
      options: [
        "Copying another person's business",
        "Identifying a skill people are willing to pay for",
        "Buying expensive equipment immediately",
        "Ignoring potential customers"
      ],
      answer: 1,
      explanation: "A useful skill that solves a real customer problem is a strong starting point."
    }
  ],

  "youtube-business": [
    {
      question: "What is the purpose of a YouTube thumbnail?",
      options: [
        "To edit audio",
        "To replace the video",
        "To visually represent a video and attract clicks",
        "To automatically monetise a channel"
      ],
      answer: 2,
      explanation: "A thumbnail helps viewers understand the video topic and decide whether to watch."
    },
    {
      question: "What does audience retention measure?",
      options: [
        "How long viewers continue watching a video",
        "How many cameras a creator owns",
        "The cost of editing software",
        "The number of video files stored"
      ],
      answer: 0,
      explanation: "Audience retention shows how much of a video viewers watch before leaving."
    }
  ],

  "live-streaming": [
    {
      question: "What is OBS Studio commonly used for?",
      options: [
        "Creating bank accounts",
        "Recording and live-streaming video",
        "Designing websites only",
        "Writing documents"
      ],
      answer: 1,
      explanation: "OBS Studio is software for recording video and producing live broadcasts."
    },
    {
      question: "Why should a streamer test their microphone before going live?",
      options: [
        "To increase screen brightness",
        "To change their internet provider",
        "To ensure viewers can hear clear audio",
        "To make the stream longer"
      ],
      answer: 2,
      explanation: "Testing audio helps prevent poor sound quality during a live broadcast."
    }
  ],

  "web-development": [
    {
      question: "What is HTML mainly used for?",
      options: [
        "Structuring content on web pages",
        "Editing audio",
        "Protecting computers from viruses",
        "Managing bank transactions"
      ],
      answer: 0,
      explanation: "HTML defines the structure and meaning of web page content."
    },
    {
      question: "What does CSS do?",
      options: [
        "Stores website passwords",
        "Styles and controls the appearance of web pages",
        "Creates internet connections",
        "Replaces HTML completely"
      ],
      answer: 1,
      explanation: "CSS controls visual presentation, including colours, spacing, typography and layouts."
    }
  ],

  "cybersecurity": [
    {
      question: "Which is a strong cybersecurity practice?",
      options: [
        "Sharing passwords",
        "Using one password everywhere",
        "Using unique passwords and multi-factor authentication",
        "Ignoring updates"
      ],
      answer: 2,
      explanation: "Unique passwords and multi-factor authentication make unauthorised access more difficult."
    },
    {
      question: "What is phishing?",
      options: [
        "A fraudulent attempt to trick people into revealing information",
        "A computer programming language",
        "A safe backup method",
        "A type of computer monitor"
      ],
      answer: 0,
      explanation: "Phishing uses deceptive messages or websites to steal information or gain access to accounts."
    }
  ],

  "entrepreneurship": [
    {
      question: "What should an entrepreneur investigate before launching a business?",
      options: [
        "Only the business logo",
        "Customer needs and market demand",
        "Their favourite colour",
        "The number of personal photographs"
      ],
      answer: 1,
      explanation: "Market research helps determine whether a business idea solves a real customer problem."
    },
    {
      question: "What is a value proposition?",
      options: [
        "A list of employees",
        "A business location",
        "A clear explanation of the value a product or service offers",
        "A company's electricity bill"
      ],
      answer: 2,
      explanation: "A value proposition explains why customers should choose a particular product or service."
    }
  ],

  "human-psychology": [
    {
      question: "What does psychology study?",
      options: [
        "Only physical brain structure",
        "Behaviour and mental processes",
        "Financial markets",
        "The movement of planets"
      ],
      answer: 1,
      explanation: "Psychology is the scientific study of behaviour and mental processes."
    },
    {
      question: "What is memory?",
      options: [
        "The process of encoding, storing and retrieving information",
        "The ability to run faster",
        "A type of computer cable",
        "A method of earning money"
      ],
      answer: 0,
      explanation: "Memory involves taking in information, retaining it and retrieving it when needed."
    }
  ],

  "financial-literacy": [
    {
      question: "What is a budget?",
      options: [
        "A type of bank card",
        "A loan agreement",
        "A plan for managing income and expenses",
        "A business advertisement"
      ],
      answer: 2,
      explanation: "A budget helps organise how money is earned, spent and saved."
    },
    {
      question: "Why is an emergency fund useful?",
      options: [
        "It guarantees investment profits",
        "It provides money for unexpected expenses",
        "It removes every financial risk",
        "It replaces all income"
      ],
      answer: 1,
      explanation: "An emergency fund can help cover unexpected costs without immediately relying on debt."
    }
  ],

  "personal-development": [
    {
      question: "What makes a goal easier to track?",
      options: [
        "Keeping it secret",
        "Making it vague",
        "Changing it every day",
        "Making it specific and measurable"
      ],
      answer: 3,
      explanation: "Specific and measurable goals make progress easier to monitor."
    },
    {
      question: "What is a productive habit?",
      options: [
        "A repeated behaviour that supports a useful outcome",
        "An activity that prevents learning",
        "A random action performed once",
        "Avoiding every responsibility"
      ],
      answer: 0,
      explanation: "Productive habits are repeated actions that help support goals and personal effectiveness."
    }
  ]
};

  

// ---------- LESSON VIEWER ----------

let activeLesson = null;


function openLesson(schoolIndex, moduleIndex, lessonIndex) {
  const school = schools[schoolIndex];
  if (!school) return;

  const module = school.modules[moduleIndex];
  if (!module) return;

  const lesson = module.lessons[lessonIndex];
  if (!lesson) return;

  activeLesson = { schoolIndex, moduleIndex, lessonIndex };

  JozzyAcademy.progress.lastLesson = {
    schoolIndex,
    moduleIndex,
    lessonIndex
  };

  saveProgress();

  const lessonId = getLessonId(
    schoolIndex,
    moduleIndex,
    lessonIndex
  );

  const completed =
    JozzyAcademy.progress.completed.includes(lessonId);

  if (!lessonViewer) {
    alert("The lesson viewer element was not found in index.html.");
    return;
  }

  // Get the assessment for this school
  const questions = getSchoolQuiz(school.id);
  const question = questions[0];

  const quizHTML = question ? `
    <section class="lesson-quiz" data-quiz-school="${escapeHTML(school.id)}">
      <h3>🧠 Knowledge Check</h3>

      <p class="quiz-question">
        ${escapeHTML(question.question)}
      </p>

      <div class="quiz-options">
        ${question.options.map((option, index) => `
          <button
            class="quiz-option"
            type="button"
            data-quiz-choice="${index}"
          >
            ${escapeHTML(option)}
          </button>
        `).join("")}
      </div>

      <p class="quiz-feedback" aria-live="polite"></p>
    </section>
  ` : `
    <section class="lesson-quiz">
      <h3>🧠 Knowledge Check</h3>
      <p>Assessment questions for this school are being prepared.</p>
    </section>
  `;

  lessonViewer.hidden = false;

  lessonViewer.innerHTML = `
    <div class="lesson-viewer-inner">

      <div class="lesson-topbar">
        <div>
          <small>${escapeHTML(school.title)}</small>
          <p>${escapeHTML(module.title)}</p>
        </div>

        <button
          type="button"
          class="lesson-close"
          data-action="close"
          aria-label="Close lesson"
        >✕</button>
      </div>

      ${createLessonContent(school, module, lesson)}

      ${quizHTML}

      <div class="lesson-actions">
        <button
          type="button"
          class="lesson-complete"
          data-action="complete"
        >
          ${completed ? "✓ Completed" : "Mark lesson as complete"}
        </button>

        <button
          type="button"
          class="lesson-next"
          data-action="next"
        >
          Next Lesson →
        </button>
      </div>

    </div>
  `;

  lessonViewer.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// ---------- LESSON NAVIGATION ----------

function getNextLesson() {
  if (!activeLesson) return null;

  let { schoolIndex, moduleIndex, lessonIndex } = activeLesson;

  lessonIndex++;

  while (schoolIndex < schools.length) {
    const school = schools[schoolIndex];

    while (moduleIndex < school.modules.length) {
      const module = school.modules[moduleIndex];

      if (lessonIndex < module.lessons.length) {
        return { schoolIndex, moduleIndex, lessonIndex };
      }

      moduleIndex++;
      lessonIndex = 0;
    }

    schoolIndex++;
    moduleIndex = 0;
    lessonIndex = 0;
  }

  return null;
}

// ---------- COMPLETE LESSON ----------

function completeLesson() {
  if (!activeLesson) return;

  const { schoolIndex, moduleIndex, lessonIndex } = activeLesson;

  const id = getLessonId(
    schoolIndex,
    moduleIndex,
    lessonIndex
  );

  if (!JozzyAcademy.progress.completed.includes(id)) {
    JozzyAcademy.progress.completed.push(id);
  }

  saveProgress();
  updateProgress();
  renderSchools(schoolSearch ? schoolSearch.value : "");

  openLesson(schoolIndex, moduleIndex, lessonIndex);
}

// ---------- QUIZ INTERACTION ----------


function handleQuizAnswer(button) {
  const viewer = lessonViewer;
  if (!viewer || !button || button.disabled) return;

  const quiz = button.closest(".lesson-quiz");
  if (!quiz) return;

  const schoolId = quiz.dataset.quizSchool;
  const questions = getSchoolQuiz(schoolId);
  const question = questions[0];

  if (!question) return;

  const selectedAnswer = Number(button.dataset.quizChoice);
  const isCorrect = selectedAnswer === question.answer;

  const options = quiz.querySelectorAll(".quiz-option");
  const feedback = quiz.querySelector(".quiz-feedback");

  if (!feedback) return;

  // Prevent answering more than once
  options.forEach(option => {
    option.disabled = true;

    const optionIndex = Number(option.dataset.quizChoice);

    if (optionIndex === question.answer) {
      option.classList.add("correct");
    }

    if (
      optionIndex === selectedAnswer &&
      !isCorrect
    ) {
      option.classList.add("incorrect");
    }
  });

  // Save quiz result
  if (!JozzyAcademy.progress.quizScores) {
    JozzyAcademy.progress.quizScores = {};
  }

  const lesson = activeLesson;

  if (lesson) {
    const lessonId = getLessonId(
      lesson.schoolIndex,
      lesson.moduleIndex,
      lesson.lessonIndex
    );

    JozzyAcademy.progress.quizScores[lessonId] = {
      score: isCorrect ? 1 : 0,
      total: 1,
      answered: true
    };

    saveProgress();
  }

  // Show feedback and explanation
  feedback.classList.remove("success", "error");

  if (isCorrect) {
    feedback.textContent =
      "Correct! " + question.explanation;

    feedback.classList.add("success");
  } else {
    feedback.textContent =
      "Not quite. " + question.explanation;

    feedback.classList.add("error");
  }
}


// ---------- CLICK EVENTS ----------


document.addEventListener("click", event => {

  // Expand or collapse school cards
  const toggle = event.target.closest(".school-toggle");

  if (toggle) {
    const card = toggle.closest(".card");
    const panel = card?.querySelector(".school-modules");

    if (panel) {
      const isOpen = !panel.hidden;
      panel.hidden = isOpen;

      toggle.setAttribute("aria-expanded", String(!isOpen));

      const icon = toggle.querySelector("span");
      if (icon) {
        icon.textContent = isOpen ? "＋" : "−";
      }
    }

    return;
  }

  // Open a lesson
  const lessonButton = event.target.closest(".module-link");

  if (lessonButton) {
    openLesson(
      Number(lessonButton.dataset.school),
      Number(lessonButton.dataset.module),
      Number(lessonButton.dataset.lesson)
    );

    return;
  }

  // Check quiz answers
  const quizButton = event.target.closest(
    ".quiz-option[data-quiz-choice]"
  );

  if (quizButton) {
    handleQuizAnswer(quizButton);
    return;
  }

  // Lesson actions
  const actionButton = event.target.closest("[data-action]");

  if (actionButton) {
    const action = actionButton.dataset.action;

    if (action === "close" && lessonViewer) {
      lessonViewer.hidden = true;
      return;
    }

    if (action === "complete") {
      completeLesson();
      return;
    }

    if (action === "next") {
      const next = getNextLesson();

      if (next) {
        openLesson(
          next.schoolIndex,
          next.moduleIndex,
          next.lessonIndex
        );
      } else {
        alert(
          "Congratulations! You have reached the end of the academy lessons."
        );
      }

      return;
    }
  }

});


// ---------- SEARCH ----------

if (schoolSearch) {
  schoolSearch.addEventListener("input", () => {
    renderSchools(schoolSearch.value);
  });
}

// ---------- MOBILE NAVIGATION ----------

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });

  mainNav.addEventListener("click", event => {
    if (event.target.closest("a")) {
      mainNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
}

// ---------- FOOTER YEAR ----------

const yearElement = $("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ---------- INITIALISE ACADEMY ----------

function initialiseAcademy() {
  loadProgress();
  renderSchools();
  updateProgress();

  console.log(
    "Jozzy Academy is ready!",
    schools.length,
    "schools;",
    getTotalLessons(),
    "lessons."
  );
}

initialiseAcademy();

