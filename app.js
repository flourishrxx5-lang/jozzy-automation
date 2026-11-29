const schools=[
["💻","Making Money Online","Explore legitimate online income models, business logic, costs and skills."],
["📣","Digital Marketing & Advertising","Learn how brands attract attention, reach customers and make sales."],
["🧠","Human Psychology & Consumer Behaviour","Understand attention, trust, decision-making and ethical persuasion."],
["▶️","YouTube Business & Audience Building","Build a channel through research, useful content and audience trust."],
["🎬","AI Filmmaking & Video Production","Create stories, films, product videos and advertisements with AI."],
["📚","Digital Products & Online Education","Create, price, launch and sell useful digital products."],
["🤝","Freelancing & Client Acquisition","Find clients, present skills, price services and deliver quality work."],
["⚙️","AI Automation & AI Agents","Build workflows, chatbots and AI-powered business processes."],
["🌐","Website, App & SaaS Development","Understand websites, applications, APIs and subscription software."],
["🛍️","E-commerce & Online Selling","Learn product research, online stores, fulfilment and customer care."],
["🎙️","Content Creation & Personal Branding","Build a recognisable voice and community across platforms."],
["🎨","AI Creative Services","Explore design, writing, editing, voiceovers and creative services."],
["🚀","Entrepreneurship & Business Building","Turn an idea into an organised business with customers."],
["💰","Business Finance & Management","Understand costs, revenue, profit, cash flow and records."],
["🔬","Advanced AI & Emerging Technology","Explore data, machine learning foundations and new markets."]
];
document.getElementById("schoolGrid").innerHTML=schools.map((s,i)=>`<article class="card"><div class="emoji">${s[0]}</div><h3>${String(i+1).padStart(2,"0")}. ${s[1]}</h3><p>${s[2]}</p></article>`).join("");
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("menu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
// JOZZY AUTOMATION - LEARNING PATH

const learningSchools = [
  {
    title: "AI Fundamentals",
    description: "Understand artificial intelligence, how it works, its capabilities and how it is changing the world.",
    modules: [
      "AI Fundamentals",
      "Introduction to Artificial Intelligence",
      "How AI Works",
      "Practical Uses of AI"
    ]
  },
  {
    title: "AI Tools & Prompt Engineering",
    description: "Learn to use powerful AI tools and communicate with them effectively to get excellent results.",
    modules: [
      "AI Tools",
      "Introduction to Prompt Engineering",
      "Writing Effective Prompts",
      "Advanced Prompt Techniques"
    ]
  },
  {
    title: "AI Projects & Practical Applications",
    description: "Apply AI knowledge to solve real problems and create useful projects.",
    modules: [
      "Planning AI Projects",
      "Building Your First AI Project",
      "Practical AI Applications",
      "Completing Real-World Projects"
    ]
  },
  {
    title: "AI Filmmaking & Video Production",
    description: "Create animated stories, films, advertisements and professional videos using AI.",
    modules: [
      "AI Storytelling",
      "AI Image Generation",
      "AI Video Generation",
      "AI Film Production"
    ]
  },
  {
    title: "AI Creative Services",
    description: "Use AI to offer creative services such as graphic design, writing, editing and voiceovers.",
    modules: [
      "AI Graphic Design",
      "AI Writing & Copy Creation",
      "AI Audio & Voiceovers",
      "Creative Service Projects"
    ]
  },
  {
    title: "Content Creation & Personal Branding",
    description: "Build a recognisable identity, create valuable content and grow an online community.",
    modules: [
      "Content Creation Basics",
      "Personal Branding",
      "Content Strategy",
      "Audience Engagement"
    ]
  },
  {
    title: "YouTube Business & Audience Building",
    description: "Build, manage and grow YouTube channels through research, content systems and monetisation.",
    modules: [
      "YouTube Channel Setup",
      "Niche & Audience Research",
      "Video Strategy & Production",
      "YouTube Growth & Monetisation"
    ]
  },
  {
    title: "Human Psychology & Consumer Behaviour",
    description: "Understand attention, trust, decision-making and why people choose products and services.",
    modules: [
      "Introduction to Human Psychology",
      "Consumer Behaviour",
      "Building Trust & Influence",
      "Ethical Persuasion"
    ]
  },
  {
    title: "Making Money Online",
    description: "Explore legitimate online income opportunities, business models and digital skills.",
    modules: [
      "Online Income Fundamentals",
      "Digital Income Models",
      "Choosing Income Opportunities",
      "Building Sustainable Online Income"
    ]
  },
  {
    title: "Freelancing & Client Acquisition",
    description: "Turn your skills into paid services, attract clients and build a freelance business.",
    modules: [
      "Choosing a Freelance Skill",
      "Portfolio Building",
      "Finding & Winning Clients",
      "Client Management"
    ]
  },
  {
    title: "Digital Products, Online Education & Digital Marketing",
    description: "Create and sell digital products, educational resources and market them effectively.",
    modules: [
      "Creating Digital Products",
      "Building Online Courses",
      "Digital Marketing Fundamentals",
      "Advertising & Sales Strategies"
    ]
  },
  {
    title: "Entrepreneurship & Business Building",
    description: "Turn ideas into organised businesses, find customers and build sustainable companies.",
    modules: [
      "Finding Business Ideas",
      "Market Research",
      "Business Models",
      "Business Growth & Scaling"
    ]
  },
  {
    title: "Business Finance, Automation & Emerging Technology",
    description: "Understand business finances, automate operations and explore emerging technologies.",
    modules: [
      "Business Finance Fundamentals",
      "Budgeting, Revenue & Profit",
      "Business Automation",
      "Emerging Technologies"
    ]
  },
  {
    title: "Website, App & SaaS Development",
    description: "Learn how websites, mobile applications, APIs and subscription-based software are built.",
    modules: [
      "Website Development Basics",
      "App Development Fundamentals",
      "Understanding APIs",
      "Building SaaS Products"
    ]
  },
  {
    title: "E-commerce & Online Selling",
    description: "Learn product research, online stores, selling strategies, fulfilment and customer care.",
    modules: [
      "E-commerce Fundamentals",
      "Product Research",
      "Building an Online Store",
      "Sales, Fulfilment & Customer Care"
    ]
  }
];

// DISPLAY THE JOZZY AUTOMATION LEARNING SCHOOLS
// DISPLAY EXPANDABLE JOZZY AUTOMATION LEARNING SCHOOLS
const schoolGrid = document.getElementById("schoolGrid");

schoolGrid.innerHTML = learningSchools.map((school, i) => `
  <article class="card">
    <div class="emoji">🎓</div>
    <h3>${String(i + 1).padStart(2, "0")}. ${school.title}</h3>
    <p>${school.description}</p>
    <p><strong>${school.modules.length} learning modules</strong></p>

    <button class="school-toggle" data-school="${i}">
      View Modules
    </button>

    <ul class="school-modules" id="modules-${i}" hidden>
    ${school.modules.map((module, moduleIndex) => `
  <li>
    <button class="module-link" data-school="${i}" data-module="${moduleIndex}">
      ${module}
    </button>
  </li>
`).join("")}
    </ul>
  </article>
`).join("");

document.querySelectorAll(".school-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const modules = document.getElementById(
      `modules-${button.dataset.school}`
    );

    modules.hidden = !modules.hidden;
    button.textContent = modules.hidden ? "View Modules" : "Hide Modules";
  });
});
document.querySelectorAll(".module-link").forEach(button => {
  button.addEventListener("click", () => {
    const school = learningSchools[button.dataset.school];
    const module = school.modules[button.dataset.module];
    alert("Module button is working: " + module);
    openLesson(school.title, module);
  });
});
  
// JOZZY AUTOMATION LESSON VIEWER
const lessonViewer = document.createElement("section");
lessonViewer.id = "lessonViewer";
lessonViewer.className = "card";
lessonViewer.hidden = true;

schoolGrid.after(lessonViewer);

function openLesson(schoolTitle, moduleTitle) {
  lessonViewer.hidden = false;

  const lessons = {
    "AI Fundamentals": {
      title: "Understanding Artificial Intelligence",
      level: "BEGINNER",
      intro: "Discover what AI is, how it works, where it is used and how it creates opportunities.",
      objectives: [
        "Explain Artificial Intelligence in simple terms.",
        "Understand how AI systems process information.",
        "Identify everyday applications of AI.",
        "Recognise opportunities to use AI."
      ],
      content: `
        <div style="background:#eef2ff;color:#172554;padding:22px;border-radius:16px;">
          <h3>🧠 What is Artificial Intelligence?</h3>
          <p>Artificial Intelligence (AI) is technology that enables computer systems to perform tasks that normally require aspects of human intelligence.</p>
          <p>These tasks include understanding language, recognising images, identifying patterns, generating content and making predictions.</p>
          <p><strong>Remember:</strong> AI is not a human being. It processes information using models, algorithms and learned patterns.</p>
        </div>

        <h3>⚙️ How AI Works</h3>
        <div style="background:linear-gradient(135deg,#101b3c,#34216b);color:white;padding:22px;border-radius:16px;text-align:center;">
          <div style="background:#263c70;padding:14px;border-radius:12px;">
            <h3>1. INPUT 📥</h3>
            <p>You provide information or instructions.</p>
          </div>
          <p style="font-size:25px;">⬇️</p>
          <div style="background:#49318c;padding:14px;border-radius:12px;">
            <h3>2. PROCESSING 🧠</h3>
            <p>The AI system analyses information using patterns learned during training.</p>
          </div>
          <p style="font-size:25px;">⬇️</p>
          <div style="background:#12665e;padding:14px;border-radius:12px;">
            <h3>3. OUTPUT ✨</h3>
            <p>The system produces a response, prediction or generated result.</p>
          </div>
        </div>

        <h3>🌍 AI in Everyday Life</h3>
        <ul>
          <li><strong>Smartphones:</strong> Face recognition and voice assistants.</li>
          <li><strong>Healthcare:</strong> Supporting analysis of medical images and information.</li>
          <li><strong>Shopping:</strong> Product recommendations.</li>
          <li><strong>Entertainment:</strong> Personalised movie and music recommendations.</li>
          <li><strong>Business:</strong> Customer support and repetitive task automation.</li>
        </ul>

        <div style="background:#fff7ed;color:#431407;padding:20px;border-radius:16px;">
          <h3>💼 Business Opportunity</h3>
          <p>Imagine owning a clothing business. AI could help you write product descriptions, generate promotional ideas, answer common customer questions and plan social media content.</p>
        </div>

        <h3>📝 Practical Assignment</h3>
        <p>Choose a small business you understand. Write down five ways AI could help that business save time or serve customers better.</p>
      `,
      question: "What is the main purpose of Artificial Intelligence?",
      options: [
        "To help computer systems perform intelligent tasks",
        "To replace every human being",
        "To make computers work without electricity"
      ],
      answer: 0,
      explanation: "Correct! AI enables computer systems to perform tasks such as understanding language, recognising patterns and generating content."
    },

    "AI Tools": {
      title: "Exploring Artificial Intelligence Tools",
      level: "BEGINNER",
      intro: "Discover the different categories of AI tools and learn how to choose the right tool for a task.",
      objectives: [
        "Understand what an AI tool is.",
        "Identify different categories of AI tools.",
        "Match tools to practical tasks.",
        "Choose tools based on your needs."
      ],
      content: `
        <div style="background:#e0f2fe;color:#164e63;padding:22px;border-radius:16px;">
          <h3>🛠️ What Are AI Tools?</h3>
          <p>AI tools are applications and software that use artificial intelligence to help people complete tasks.</p>
          <p>They can assist with writing, research, image creation, video production, audio generation, coding and business automation.</p>
        </div>

        <h3>🧰 Major Categories of AI Tools</h3>

        <div style="background:#eef2ff;color:#172554;padding:18px;border-radius:15px;margin:12px 0;">
          <h3>💬 1. AI Writing Assistants</h3>
          <p>Help generate ideas, explain concepts, draft articles, write scripts and organise information.</p>
          <p><strong>Example:</strong> ChatGPT.</p>
        </div>

        <div style="background:#f5f3ff;color:#3b0764;padding:18px;border-radius:15px;margin:12px 0;">
          <h3>🎨 2. AI Image Generators</h3>
          <p>Create illustrations, product images, character designs and visual concepts from instructions.</p>
          <p><strong>Examples:</strong> Adobe Firefly and image-generation tools.</p>
        </div>

        <div style="background:#ecfdf5;color:#14532d;padding:18px;border-radius:15px;margin:12px 0;">
          <h3>🎬 3. AI Video Tools</h3>
          <p>Help create video clips, animate images and develop visual content.</p>
          <p><strong>Examples:</strong> Google Flow and other AI video generators.</p>
        </div>

        <div style="background:#fff7ed;color:#431407;padding:18px;border-radius:15px;margin:12px 0;">
          <h3>🎙️ 4. AI Audio Tools</h3>
          <p>Assist with speech generation, transcription, audio cleanup and sound production.</p>
        </div>

        <div style="background:#fdf2f8;color:#831843;padding:18px;border-radius:15px;margin:12px 0;">
          <h3>⚡ 5. AI Automation Tools</h3>
          <p>Connect applications and automate repetitive workflows, reducing manual work.</p>
        </div>

        <h3>🎯 How to Choose the Right Tool</h3>
        <ol>
          <li>Identify the task you want to complete.</li>
          <li>Find a tool designed for that task.</li>
          <li>Compare its features, pricing and limitations.</li>
          <li>Test it with a small project.</li>
          <li>Check the quality of its results before using them.</li>
        </ol>

        <div style="background:#102d27;color:white;padding:20px;border-radius:16px;">
          <h3>📝 Practical Assignment</h3>
          <p>Imagine you want to create a short educational YouTube video.</p>
          <p>Identify one tool for writing the script, one for creating images, one for generating video and one for editing.</p>
          <p>Explain why you selected each tool.</p>
        </div>
      `,
      question: "Which category of AI tool is primarily used to generate images from text instructions?",
      options: [
        "AI audio tools",
        "AI image generators",
        "AI spreadsheet tools"
      ],
      answer: 1,
      explanation: "Correct! AI image generators turn written descriptions into visual content such as illustrations, characters and scenes."
    },

    "Prompt Engineering": {
      title: "Mastering Prompt Engineering",
      level: "BEGINNER TO INTERMEDIATE",
      intro: "Learn how to communicate with AI systems using clear, detailed and effective instructions.",
      objectives: [
        "Understand what a prompt is.",
        "Identify the parts of a strong prompt.",
        "Write specific instructions for AI.",
        "Improve weak prompts through revision."
      ],
      content: `
        <div style="background:#f5f3ff;color:#3b0764;padding:22px;border-radius:16px;">
          <h3>✍️ What Is Prompt Engineering?</h3>
          <p>Prompt engineering is the process of designing and improving instructions given to an AI system to get more useful results.</p>
          <p>A prompt can be a question, command, description or detailed set of instructions.</p>
        </div>

        <h3>🧩 Five Parts of a Strong Prompt</h3>
        <ol>
          <li><strong>Role:</strong> Tell the AI what role to perform.</li>
          <li><strong>Task:</strong> Clearly state what you want.</li>
          <li><strong>Context:</strong> Give relevant background information.</li>
          <li><strong>Requirements:</strong> Explain the details and restrictions.</li>
          <li><strong>Format:</strong> Describe how you want the answer presented.</li>
        </ol>

        <div style="background:#fff7ed;color:#431407;padding:20px;border-radius:16px;">
          <h3>❌ Weak Prompt</h3>
          <p>"Write a story."</p>
          <p>This gives the AI very little information about the story you want.</p>
        </div>

        <div style="background:#ecfdf5;color:#14532d;padding:20px;border-radius:16px;">
          <h3>✅ Improved Prompt</h3>
          <p>"Act as an experienced African storyteller. Write a suspenseful short story set in a Nigerian village about a young man who discovers a family secret. Use natural dialogue, emotional scenes and a surprising ending. Divide the story into five scenes."</p>
        </div>

        <h3>🔄 Improve Your Results</h3>
        <ul>
          <li>Be specific rather than vague.</li>
          <li>Provide examples when useful.</li>
          <li>Break complicated tasks into smaller steps.</li>
          <li>Review the result and give corrective instructions.</li>
          <li>Check important facts instead of blindly trusting AI.</li>
        </ul>

        <div style="background:linear-gradient(135deg,#101b3c,#34216b);color:white;padding:20px;border-radius:16px;">
          <h3>🎯 Practical Assignment</h3>
          <p>Write a detailed prompt asking an AI assistant to create a one-week social media content plan for a small Nigerian fashion business.</p>
          <p>Include its role, task, audience, context, requirements and desired format.</p>
        </div>
      `,
      question: "Which of these is most likely to produce a useful AI response?",
      options: [
        "Give no details and hope for the best",
        "Give clear instructions, context and requirements",
        "Use as many unrelated words as possible"
      ],
      answer: 1,
      explanation: "Correct! Clear instructions and relevant context help the AI understand what you need and produce a more useful result."
    },

    "AI Projects": {
      title: "Building Real Projects with AI",
      level: "INTERMEDIATE",
      intro: "Move beyond theory and learn how to combine AI tools to create useful projects.",
      objectives: [
        "Identify a problem worth solving.",
        "Plan an AI-assisted project.",
        "Choose suitable tools.",
        "Test and improve a finished project."
      ],
      content: `
        <div style="background:#ecfdf5;color:#14532d;padding:22px;border-radius:16px;">
          <h3>🚀 From Learning to Building</h3>
          <p>AI becomes more valuable when you use it to solve real problems.</p>
          <p>An AI project combines a clear goal, appropriate tools, good instructions and human review to produce a useful result.</p>
        </div>

        <h3>📋 The Five Project Stages</h3>
        <div style="background:#101b3c;color:white;padding:20px;border-radius:16px;">
          <p>🔎 <strong>1. Identify a problem</strong><br>Choose something that needs improvement or a solution.</p>
          <p>🗺️ <strong>2. Plan the project</strong><br>Define your audience, objectives and expected result.</p>
          <p>🛠️ <strong>3. Select your tools</strong><br>Choose suitable AI applications for each task.</p>
          <p>🏗️ <strong>4. Build and test</strong><br>Create your project, review it and correct mistakes.</p>
          <p>🎉 <strong>5. Present your result</strong><br>Share your work and collect feedback.</p>
        </div>

        <h3>💡 Project Ideas</h3>
        <ul>
          <li>Create an AI-assisted digital marketing plan.</li>
          <li>Develop a short animated African story.</li>
          <li>Build a customer-support chatbot prototype.</li>
          <li>Create an illustrated beginner's guide.</li>
          <li>Develop a content calendar for a small business.</li>
        </ul>

        <div style="background:#fff7ed;color:#431407;padding:20px;border-radius:16px;">
          <h3>🏆 Final Practical Project</h3>
          <p>Create a small business promotion package using AI.</p>
          <ol>
            <li>Choose a business.</li>
            <li>Write a description of its target customers.</li>
            <li>Generate three promotional ideas.</li>
            <li>Create one promotional image.</li>
            <li>Write a social media caption.</li>
            <li>Review and present your final package.</li>
          </ol>
        </div>
      `,
      question: "What should you do before selecting AI tools for a project?",
      options: [
        "Identify the problem and define the project goal",
        "Choose the most expensive application",
        "Start generating random content"
      ],
      answer: 0,
      explanation: "Correct! A clear problem and goal help you choose the right tools and measure whether the project succeeds."
    }
  };

  if (schoolTitle !== "AI & Artificial Intelligence") {
    lessonViewer.innerHTML = `
      <h2>${schoolTitle}</h2>
      <p>This learning school is currently being developed.</p>
      <button onclick="document.getElementById('lessonViewer').hidden = true">Close Lesson</button>
    `;
    lessonViewer.scrollIntoView({ behavior: "smooth" });
    return;
  }

  const lesson = lessons[moduleTitle];

  if (!lesson) {
    lessonViewer.innerHTML = `
      <h2>Lesson coming soon</h2>
      <p>This lesson is being prepared.</p>
      <button onclick="document.getElementById('lessonViewer').hidden = true">Close Lesson</button>
    `;
    lessonViewer.scrollIntoView({ behavior: "smooth" });
    return;
  }

  lessonViewer.innerHTML = `
    <div style="background:linear-gradient(135deg,#101b3c,#34216b);color:white;padding:25px;border-radius:18px;margin-bottom:22px;">
      <p style="color:#a9b9ff;font-weight:bold;">JOZZY AUTOMATION • ${lesson.level}</p>
      <h2 style="font-size:27px;">${lesson.title}</h2>
      <p>${lesson.intro}</p>
      <span style="background:#6548c8;padding:7px 12px;border-radius:20px;">${moduleTitle}</span>
    </div>

    <div style="background:#eef2ff;color:#172554;padding:20px;border-radius:16px;">
      <h3>🎯 Learning Objectives</h3>
      <ul>
        ${lesson.objectives.map(item => `<li>${item}</li>`).join("")}
      </ul>
    </div>

    <div style="margin-top:22px;">
      ${lesson.content}
    </div>

    <div style="background:#172554;color:white;padding:22px;border-radius:16px;margin-top:22px;">
      <h3>🧠 Knowledge Check</h3>
      <p>${lesson.question}</p>
      ${lesson.options.map((option, index) => `
        <button class="quiz-option" data-option="${index}" style="display:block;width:100%;text-align:left;padding:13px;margin:9px 0;border:1px solid #7184bd;border-radius:10px;background:#263c70;color:white;">
          ${option}
        </button>
      `).join("")}
      <p id="quiz-feedback" aria-live="polite"></p>
    </div>

    <button onclick="document.getElementById('lessonViewer').hidden = true" style="margin-top:20px;padding:12px 20px;border-radius:10px;">
      Close Lesson
    </button>
  `;

  lessonViewer.querySelectorAll(".quiz-option").forEach(button => {
    button.addEventListener("click", () => {
      const feedback = lessonViewer.querySelector("#quiz-feedback");
      const selected = Number(button.dataset.option);
      const correct = selected === lesson.answer;

      feedback.textContent = correct
        ? "🎉 Correct! " + lesson.explanation
        : "Not quite. Try again and review the lesson.";

      feedback.style.color = correct ? "#86efac" : "#fca5a5";

      if (correct) {
        lessonViewer.querySelectorAll(".quiz-option").forEach(option => {
          option.disabled = true;
        });
      }
    });
  });

  lessonViewer.scrollIntoView({ behavior: "smooth" });
}
const completedLessons = JSON.parse(
  localStorage.getItem("jozzyCompletedLessons") || "[]"
);

const lessonKey = `${schoolTitle}::${moduleTitle}`;

const completeButton = document.createElement("button");

completeButton.textContent = completedLessons.includes(lessonKey)
  ? "✓ Completed"
  : "Mark as Completed";

completeButton.addEventListener("click", () => {
  if (!completedLessons.includes(lessonKey)) {
    completedLessons.push(lessonKey);
    localStorage.setItem(
      "jozzyCompletedLessons",
      JSON.stringify(completedLessons)
    );
    completeButton.textContent = "✓ Completed";
  }
});

lessonViewer.appendChild(completeButton);
