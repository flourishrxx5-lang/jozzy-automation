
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
const mainNav = $(".main-nav");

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
  const title = escapeHTML(lesson);
  const moduleTitle = escapeHTML(module.title);
  const schoolTitle = escapeHTML(school.title);

  return `
    <div class="lesson-content">

      <span class="lesson-label">
        ${escapeHTML(school.category)}
      </span>

      <h2>${title}</h2>

      <p class="lesson-intro">
        Welcome to this lesson in ${schoolTitle}.
        This lesson will help you understand
        ${title.toLowerCase()} and how it connects
        to ${moduleTitle.toLowerCase()}.
      </p>

      <section class="lesson-section">
        <h3>🎯 What you will learn</h3>
        <ul>
          <li>Understand the meaning and purpose of ${title}.</li>
          <li>Recognise its important concepts and applications.</li>
          <li>Identify how it can be used in real situations.</li>
          <li>Apply what you have learned through practical work.</li>
        </ul>
      </section>

      <section class="lesson-section">
        <h3>📖 Understanding the topic</h3>

        <p>
          Every important skill begins with understanding its
          foundations. Before trying advanced techniques, learn
          the basic principles behind the topic and why they matter.
        </p>

        <p>
          Start by breaking ${title} into smaller ideas.
          Study each idea carefully, observe examples, and
          identify how the concepts work together.
        </p>

        <p>
          Do not focus only on memorising definitions.
          Your goal is to understand the process, recognise
          problems and know when to apply the knowledge.
        </p>
      </section>

      <section class="lesson-section">
        <h3>🛠️ Practical learning steps</h3>

        <ol>
          <li>Research the basic concepts behind this topic.</li>
          <li>Study at least two practical examples.</li>
          <li>Try the process yourself using an appropriate tool.</li>
          <li>Record what worked, what failed and what you learned.</li>
          <li>Repeat the exercise until you can explain the process.</li>
        </ol>
      </section>

      <section class="lesson-section">
        <h3>💡 Professional tip</h3>
        <p>
          Build real projects as you learn. A practical result
          demonstrates your understanding much better than
          simply reading about a skill.
        </p>
      </section>

      <section class="lesson-section lesson-project">
        <h3>🚀 Your practical assignment</h3>

        <p>
          Create a small project that demonstrates your
          understanding of ${title}.
        </p>

        <ul>
          <li>Write down the goal of your project.</li>
          <li>Choose the tools you need.</li>
          <li>Complete the project yourself.</li>
          <li>Save your result in a learning portfolio.</li>
        </ul>
      </section>

      <section class="lesson-section">
        <h3>📚 Useful learning resources</h3>

        <div class="lesson-resources">
          ${resources.slice(0, 5).map(resource => `
            <a
              href="${resource.url}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>${escapeHTML(resource.name)}</strong>
              <span>${escapeHTML(resource.description)}</span>
            </a>
          `).join("")}
        </div>
      </section>

    </div>
  `;
}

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

      <section class="lesson-quiz">
        <h3>🧠 Knowledge check</h3>

        <p>
          What is the best way to develop a practical understanding
          of ${escapeHTML(lesson)}?
        </p>

        <div class="quiz-options">
          <button class="quiz-option" data-answer="wrong" type="button">
            Memorise the title without practising.
          </button>

          <button class="quiz-option" data-answer="correct" type="button">
            Study the concepts, practise and apply them.
          </button>

          <button class="quiz-option" data-answer="wrong" type="button">
            Avoid examples and practical exercises.
          </button>
        </div>

        <p class="quiz-feedback" aria-live="polite"></p>
      </section>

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
  if (!viewer) return;

  const options = viewer.querySelectorAll(".quiz-option");
  const feedback = viewer.querySelector(".quiz-feedback");

  if (!feedback || button.disabled) return;

  options.forEach(option => {
    option.disabled = true;

    if (option.dataset.answer === "correct") {
      option.classList.add("correct");
    }
  });

  if (button.dataset.answer === "correct") {
    feedback.textContent =
      "Correct! Understanding improves when you study and practise.";
    feedback.classList.add("success");
  } else {
    feedback.textContent =
      "Not quite. Review the lesson and try to understand the practical steps.";
    feedback.classList.add("error");
  }
}

// ---------- CLICK EVENTS ----------

document.addEventListener("click", event => {
  const toggle = event.target.closest(".school-toggle");

  if (toggle) {
    const card = toggle.closest(".card");
    const panel = card?.querySelector(".school-modules");

    if (panel) {
      const isOpen = !panel.hidden;
      panel.hidden = isOpen;

      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.querySelector("span").textContent =
        isOpen ? "＋" : "−";
    }

    return;
  }

  const lessonButton = event.target.closest(".module-link");

  if (lessonButton) {
    openLesson(
      Number(lessonButton.dataset.school),
      Number(lessonButton.dataset.module),
      Number(lessonButton.dataset.lesson)
    );
    return;
  }

  const quizButton = event.target.closest(".quiz-option");

  if (quizButton) {
    handleQuizAnswer(quizButton);
    return;
  }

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
        alert("Congratulations! You have reached the end of the academy lessons.");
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

