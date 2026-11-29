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
      questions: [
        {
          question: "What is the main purpose of Artificial Intelligence?",
          options: [
            "To help computer systems perform intelligent tasks",
            "To replace every human being",
            "To make computers work without electricity"
          ],
          answer: 0,
          explanation: "AI enables computer systems to perform tasks such as understanding language, recognising patterns and generating content."
        }
      ]
    },

    "Introduction to Artificial Intelligence": {
      title: "Introduction to Artificial Intelligence",
      level: "BEGINNER",
      intro: "Build a strong foundation by learning the meaning, history, types and major capabilities of artificial intelligence.",
      objectives: [
        "Define artificial intelligence.",
        "Understand the difference between AI and traditional software.",
        "Identify major categories of AI.",
        "Understand the history and development of AI.",
        "Recognise the strengths and limitations of AI."
      ],
      content: `
        <h3>1. What Exactly Is AI?</h3>
        <p>Artificial Intelligence is a field of computer science focused on creating systems that can perform tasks associated with human intelligence.</p>
        <p>These tasks include learning from information, recognising patterns, understanding language, solving problems and making predictions.</p>

        <div style="background:#eef2ff;color:#172554;padding:20px;border-radius:16px;">
          <h3>Think of it this way</h3>
          <p>A normal calculator follows instructions to calculate numbers. An AI system may analyse thousands of examples to recognise patterns, classify information or generate a response.</p>
        </div>

        <h3>2. A Brief History of AI</h3>
        <ul>
          <li><strong>1950:</strong> Alan Turing published influential work about machine intelligence and proposed what became known as the Turing Test.</li>
          <li><strong>1956:</strong> The Dartmouth research project helped establish artificial intelligence as a formal field of study.</li>
          <li><strong>1980s:</strong> Expert systems became popular for applying specialised knowledge to specific problems.</li>
          <li><strong>2010s:</strong> Advances in machine learning, deep learning and computing led to major improvements in AI.</li>
          <li><strong>2020s:</strong> Generative AI became widely accessible for writing, images, audio, video and coding.</li>
        </ul>

        <h3>3. Main Categories of AI</h3>
        <div style="background:#e0f2fe;color:#164e63;padding:18px;border-radius:15px;margin:12px 0;">
          <h4>Narrow AI (ANI)</h4>
          <p>AI designed to perform specific tasks. Examples include recommendation systems, voice assistants and image recognition.</p>
          <p><strong>Important:</strong> Nearly all AI systems currently used in everyday life belong to this category.</p>
        </div>

        <div style="background:#f5f3ff;color:#3b0764;padding:18px;border-radius:15px;margin:12px 0;">
          <h4>Artificial General Intelligence (AGI)</h4>
          <p>A proposed form of AI that could learn and perform a broad range of intellectual tasks at a human-like level. It has not been established as an achieved technology.</p>
        </div>

        <div style="background:#fff7ed;color:#431407;padding:18px;border-radius:15px;margin:12px 0;">
          <h4>Artificial Superintelligence (ASI)</h4>
          <p>A hypothetical form of intelligence that would greatly exceed human intellectual abilities across many fields. It remains theoretical.</p>
        </div>

        <h3>4. AI Compared with Traditional Software</h3>
        <p>Traditional software generally follows rules and instructions written by developers. Machine-learning systems can learn patterns from examples and use those patterns to make predictions or decisions.</p>
        <p>For example, a traditional program might follow a fixed rule to calculate a discount. An AI recommendation system might analyse customer behaviour to predict which products someone may like.</p>

        <h3>5. What AI Can and Cannot Do</h3>
        <p><strong>AI can:</strong></p>
        <ul>
          <li>Analyse large amounts of information.</li>
          <li>Generate text, images, audio and other content.</li>
          <li>Identify patterns in data.</li>
          <li>Assist with research, planning and problem-solving.</li>
        </ul>
        <p><strong>AI limitations:</strong></p>
        <ul>
          <li>It can produce incorrect information.</li>
          <li>It can reflect biases in its training data.</li>
          <li>It may misunderstand unclear instructions.</li>
          <li>It does not automatically understand the world as humans do.</li>
        </ul>

        <div style="background:#102d27;color:white;padding:20px;border-radius:16px;">
          <h3>📝 Practical Assignment</h3>
          <p>Identify five AI applications you encounter in everyday life. For each one, explain what task it performs and how it helps people.</p>
        </div>
      `,
      questions: [
        {
          question: "What does Artificial Intelligence mainly focus on?",
          options: [
            "Creating systems that perform tasks associated with intelligence",
            "Manufacturing computer screens",
            "Replacing all forms of electricity"
          ],
          answer: 0,
          explanation: "AI focuses on building systems that can perform tasks such as learning, recognising patterns and solving problems."
        },
        {
          question: "When was the Dartmouth research project that helped establish AI as a formal field held?",
          options: ["1940", "1956", "2005"],
          answer: 1,
          explanation: "The 1956 Dartmouth project helped establish artificial intelligence as a formal research field."
        },
        {
          question: "Which category describes most AI applications currently used in everyday life?",
          options: [
            "Artificial Superintelligence",
            "Artificial General Intelligence",
            "Narrow Artificial Intelligence"
          ],
          answer: 2,
          explanation: "Narrow AI is designed for specific tasks and includes common systems such as recommendation engines and voice assistants."
        },
        {
          question: "What is one important difference between traditional rule-based software and machine learning?",
          options: [
            "Machine learning can identify patterns from examples",
            "Traditional software never uses instructions",
            "Machine learning does not need data"
          ],
          answer: 0,
          explanation: "Machine-learning systems use data to learn patterns that help them make predictions or classifications."
        },
        {
          question: "Which statement about AI is correct?",
          options: [
            "AI always produces correct information",
            "AI can make mistakes and requires human review",
            "AI understands everything exactly like a human"
          ],
          answer: 1,
          explanation: "AI can produce inaccurate or biased results. Important information should always be checked."
        }
      ]
    },

    "How AI Works": {
      title: "How Artificial Intelligence Works",
      level: "BEGINNER",
      intro: "Understand data, algorithms, machine learning, neural networks and generative AI through simple explanations and examples.",
      objectives: [
        "Explain the role of data in AI.",
        "Understand algorithms and models.",
        "Describe the basic machine-learning process.",
        "Understand neural networks and deep learning.",
        "Explain how generative AI produces content."
      ],
      content: `
        <h3>1. The Foundation: Data</h3>
        <p>Data is information that a computer system can process. It may include text, numbers, photographs, sound recordings, videos or measurements.</p>
        <p>AI systems use data to identify patterns and learn relationships that help them perform tasks.</p>

        <div style="background:#eef2ff;color:#172554;padding:20px;border-radius:16px;">
          <h3>Example: Teaching AI to Recognise Cats</h3>
          <p>Imagine giving a computer thousands of labelled photographs of cats and other animals.</p>
          <p>The system analyses visual patterns such as shapes, ears, eyes and other features. It learns to recognise patterns associated with cats.</p>
          <p>When shown a new photograph, it can estimate whether the image contains a cat.</p>
        </div>

        <h3>2. What Is an Algorithm?</h3>
        <p>An algorithm is a set of instructions or steps used to solve a problem or complete a task.</p>
        <p>Algorithms help determine how information is processed. In machine learning, learning algorithms use data to adjust a model so that its predictions improve.</p>

        <h3>3. What Is an AI Model?</h3>
        <p>An AI model is a system that has learned patterns from data. Once trained, it can use what it has learned to make predictions, classify information or generate outputs.</p>
        <p>For example, a language model can analyse the words in a prompt and generate a relevant response.</p>

        <h3>4. Understanding Machine Learning</h3>
        <p>Machine learning is a branch of AI that allows computer systems to learn patterns from data rather than relying only on manually written rules for every situation.</p>

        <div style="background:#101b3c;color:white;padding:20px;border-radius:16px;">
          <h3>🔄 The Machine-Learning Process</h3>
          <p><strong>Step 1 — Collect data:</strong> Gather useful examples.</p>
          <p><strong>Step 2 — Prepare data:</strong> Organise and clean the information.</p>
          <p><strong>Step 3 — Train a model:</strong> Use a learning algorithm to identify patterns.</p>
          <p><strong>Step 4 — Evaluate:</strong> Test the model using data it has not learned from.</p>
          <p><strong>Step 5 — Improve:</strong> Adjust the system when results are not good enough.</p>
        </div>

        <h3>5. What Is Deep Learning?</h3>
        <p>Deep learning is a type of machine learning that uses neural networks with multiple processing layers.</p>
        <p>These networks are inspired in a simplified way by how connected neurons work in the human brain, although computers and biological brains operate very differently.</p>

        <h3>6. What Is Generative AI?</h3>
        <p>Generative AI refers to AI systems that can produce new content, including text, images, audio, video and computer code.</p>
        <ul>
          <li>Language models can generate written responses.</li>
          <li>Image models can create pictures from descriptions.</li>
          <li>Audio models can generate speech or music.</li>
          <li>Video models can generate or transform video content.</li>
        </ul>

        <h3>7. Why AI Sometimes Makes Mistakes</h3>
        <p>AI models learn from data and patterns. If the information is incomplete, inaccurate or biased, the output may also be unreliable.</p>
        <p>Generative AI may produce a convincing answer that contains incorrect facts. This is sometimes called a hallucination.</p>

        <div style="background:#fff7ed;color:#431407;padding:20px;border-radius:16px;">
          <h3>📝 Practical Assignment</h3>
          <p>Imagine building an AI system that identifies different fruits.</p>
          <p>Describe what data you would collect, how you would train the model, how you would test it and how you would improve its accuracy.</p>
        </div>
      `,
      questions: [
        {
          question: "What is the role of data in many AI systems?",
          options: [
            "It provides information from which systems can learn patterns",
            "It automatically replaces computer hardware",
            "It prevents AI from processing information"
          ],
          answer: 0,
          explanation: "Data provides examples and information that machine-learning systems use to identify patterns."
        },
        {
          question: "What is an algorithm?",
          options: [
            "A physical computer screen",
            "A set of instructions or steps for solving a problem",
            "A type of internet connection"
          ],
          answer: 1,
          explanation: "An algorithm is a set of steps or instructions used to complete a task or solve a problem."
        },
        {
          question: "What is an AI model?",
          options: [
            "A computer that never makes mistakes",
            "A collection of computer cables",
            "A system that has learned patterns from data"
          ],
          answer: 2,
          explanation: "An AI model learns patterns from data and uses them to make predictions or generate outputs."
        },
        {
          question: "What makes deep learning different from many simpler machine-learning approaches?",
          options: [
            "It uses neural networks with multiple processing layers",
            "It does not use data",
            "It can only perform calculations"
          ],
          answer: 0,
          explanation: "Deep learning uses neural networks containing multiple layers to learn complex patterns."
        },
        {
          question: "What is generative AI designed to do?",
          options: [
            "Only store computer files",
            "Generate new content such as text, images and audio",
            "Only calculate electricity bills"
          ],
          answer: 1,
          explanation: "Generative AI can produce new content such as written responses, images, audio, video and code."
        }
      ]
    },

    "Practical Uses of AI": {
      title: "Practical Uses of Artificial Intelligence",
      level: "BEGINNER",
      intro: "Explore how AI is being used in real life, business, education, healthcare, entertainment and creative industries.",
      objectives: [
        "Identify important real-world applications of AI.",
        "Understand how AI supports businesses.",
        "Explore AI opportunities in creative work.",
        "Recognise the importance of human supervision.",
        "Identify a problem that AI could help solve."
      ],
      content: `
        <h3>1. AI in Everyday Life</h3>
        <p>AI is already part of many everyday activities. It helps organise information, recommend content, recognise speech and assist with digital services.</p>
        <ul>
          <li><strong>Smartphones:</strong> Voice assistants, face recognition and predictive text.</li>
          <li><strong>Entertainment:</strong> Personalised movie, music and video recommendations.</li>
          <li><strong>Navigation:</strong> Traffic predictions and route suggestions.</li>
          <li><strong>Shopping:</strong> Product recommendations and customer support.</li>
        </ul>

        <h3>2. AI in Business</h3>
        <p>Businesses use AI to improve efficiency, understand customers and support decision-making.</p>
        <div style="background:#eef2ff;color:#172554;padding:18px;border-radius:15px;">
          <h4>Example: A Small Fashion Business</h4>
          <ul>
            <li>Generate product descriptions.</li>
            <li>Develop social media content ideas.</li>
            <li>Draft customer-service responses.</li>
            <li>Analyse customer feedback.</li>
            <li>Organise product information.</li>
          </ul>
        </div>

        <h3>3. AI in Education</h3>
        <p>AI can support teachers and students by explaining difficult topics, generating practice questions, translating information and helping organise study plans.</p>
        <p>Students should still think independently, verify facts and follow their school's academic rules.</p>

        <h3>4. AI in Healthcare</h3>
        <p>AI can assist healthcare professionals with tasks such as analysing medical images, identifying patterns in health data and supporting administrative work.</p>
        <p>AI tools do not replace qualified healthcare professionals. Medical decisions require appropriate professional judgement.</p>

        <h3>5. AI in Creative Industries</h3>
        <ul>
          <li><strong>Writing:</strong> Brainstorming, outlining and editing.</li>
          <li><strong>Design:</strong> Generating visual concepts and illustrations.</li>
          <li><strong>Film:</strong> Developing storyboards and video concepts.</li>
          <li><strong>Audio:</strong> Transcription, voice generation and audio cleanup.</li>
          <li><strong>Marketing:</strong> Developing campaign ideas and promotional content.</li>
        </ul>

        <h3>6. AI in Agriculture and Industry</h3>
        <p>AI can help analyse crop images, monitor equipment, predict maintenance needs and improve production planning.</p>

        <h3>7. Choosing the Right AI Opportunity</h3>
        <p>Before using AI, ask yourself:</p>
        <ol>
          <li>What problem am I trying to solve?</li>
          <li>Can AI genuinely help with this problem?</li>
          <li>What information will the AI need?</li>
          <li>How will I check the results?</li>
          <li>Will using AI save time, improve quality or create value?</li>
        </ol>

        <div style="background:#102d27;color:white;padding:20px;border-radius:16px;">
          <h3>🏆 Practical Project</h3>
          <p>Choose a real small business, such as a restaurant, clothing shop, salon or phone-accessories store.</p>
          <p>Create a simple AI improvement plan containing:</p>
          <ol>
            <li>A description of the business.</li>
            <li>Three problems the business faces.</li>
            <li>Three ways AI could help.</li>
            <li>The tools you would use.</li>
            <li>How you would measure whether your ideas worked.</li>
          </ol>
        </div>

        <h3>⚠️ Responsible AI Use</h3>
        <p>Protect private information, respect copyright, check important facts and be transparent when AI-generated content needs to be disclosed. Always keep human judgement involved in important decisions.</p>
      `,
      questions: [
        {
          question: "How can AI help a small fashion business?",
          options: [
            "By automatically guaranteeing every product will sell",
            "By helping create product descriptions and promotional ideas",
            "By removing the need to understand customers"
          ],
          answer: 1,
          explanation: "AI can help a business create product descriptions, promotional content and customer-service drafts."
        },
        {
          question: "Which is a practical use of AI in education?",
          options: [
            "Helping explain difficult topics and create practice questions",
            "Guaranteeing every student gets perfect grades",
            "Removing the need for teachers"
          ],
          answer: 0,
          explanation: "AI can support learning by explaining concepts and creating practice materials, but it does not replace teachers or independent thinking."
        },
        {
          question: "How should healthcare professionals use AI?",
          options: [
            "As a complete replacement for medical judgement",
            "Without checking its results",
            "As a support tool alongside professional judgement"
          ],
          answer: 2,
          explanation: "AI can assist healthcare professionals, but medical decisions require qualified human judgement."
        },
        {
          question: "What should you do before choosing an AI tool for a business problem?",
          options: [
            "Buy the most expensive tool immediately",
            "Identify the problem you want to solve",
            "Use every available AI application"
          ],
          answer: 1,
          explanation: "Start with the problem. Then choose tools that genuinely help solve it."
        },
        {
          question: "Which is an example of responsible AI use?",
          options: [
            "Checking important facts and protecting private information",
            "Sharing confidential customer information with any AI tool",
            "Assuming every AI response is correct"
          ],
          answer: 0,
          explanation: "Responsible AI use includes fact-checking, protecting privacy and applying human judgement."
        }
      ]
    }
  };

if (
  schoolTitle !== "AI Fundamentals" &&
  schoolTitle !== "AI Tools & Prompt Engineering"
) {
    lessonViewer.innerHTML = `
      <h2>${schoolTitle}</h2>
      <p>This learning school is currently being developed.</p>
      <button onclick="document.getElementById('lessonViewer').hidden = true">
        Close Lesson
      </button>
    `;
    lessonViewer.scrollIntoView({ behavior: "smooth" });
    return;
  }

  const lesson = lessons[moduleTitle];

  if (!lesson) {
    lessonViewer.innerHTML = `
      <h2>Lesson coming soon</h2>
      <p>This lesson is being prepared.</p>
      <button onclick="document.getElementById('lessonViewer').hidden = true">
        Close Lesson
      </button>
    `;
    lessonViewer.scrollIntoView({ behavior: "smooth" });
    return;
  }

  const completedLessons = JSON.parse(
    localStorage.getItem("jozzyCompletedLessons") || "[]"
  );

  const lessonKey = `${schoolTitle}::${moduleTitle}`;

  lessonViewer.innerHTML = `
    <div style="background:linear-gradient(135deg,#101b3c,#34216b);color:white;padding:25px;border-radius:18px;margin-bottom:22px;">
      <p style="color:#a9b9ff;font-weight:bold;">
        JOZZY AUTOMATION • ${lesson.level}
      </p>
      <h2 style="font-size:27px;">${lesson.title}</h2>
      <p>${lesson.intro}</p>
      <span style="background:#6548c8;padding:7px 12px;border-radius:20px;">
        ${moduleTitle}
      </span>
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
      <p>Answer the following questions to test your understanding.</p>

      ${lesson.questions.map((question, index) => `
        <div class="quiz-question" style="margin:20px 0;padding:15px;border:1px solid #7184bd;border-radius:12px;">
          <p><strong>Question ${index + 1} of ${lesson.questions.length}</strong></p>
          <p>${question.question}</p>

          ${question.options.map((option, optionIndex) => `
            <button
              class="quiz-option"
              data-question="${index}"
              data-option="${optionIndex}"
              style="display:block;width:100%;text-align:left;padding:13px;margin:9px 0;border:1px solid #7184bd;border-radius:10px;background:#263c70;color:white;"
            >
              ${option}
            </button>
          `).join("")}

          <p class="quiz-feedback" aria-live="polite"></p>
        </div>
      `).join("")}
    </div>

    <button id="completeLessonButton" style="margin-top:20px;padding:13px 20px;border-radius:10px;">
      ${completedLessons.includes(lessonKey) ? "✓ Completed" : "Mark as Completed"}
    </button>

    <button onclick="document.getElementById('lessonViewer').hidden = true" style="margin:12px;padding:12px 20px;border-radius:10px;">
      Close Lesson
    </button>
  `;

  lessonViewer.querySelectorAll(".quiz-option").forEach(button => {
    button.addEventListener("click", () => {
      const questionIndex = Number(button.dataset.question);
      const selected = Number(button.dataset.option);
      const question = lesson.questions[questionIndex];

      const questionContainer = button.closest(".quiz-question");
      const feedback = questionContainer.querySelector(".quiz-feedback");

      const correct = selected === question.answer;

      feedback.textContent = correct
        ? "🎉 Correct! " + question.explanation
        : "Not quite. Review the lesson and try again.";

      feedback.style.color = correct ? "#86efac" : "#fca5a5";

      if (correct) {
        questionContainer.querySelectorAll(".quiz-option").forEach(option => {
          option.disabled = true;
          option.style.opacity = "0.65";
        });

        button.style.background = "#166534";
      }
    });
  });

  const completeButton = lessonViewer.querySelector("#completeLessonButton");

  completeButton.addEventListener("click", () => {
    const savedLessons = JSON.parse(
      localStorage.getItem("jozzyCompletedLessons") || "[]"
    );

    if (!savedLessons.includes(lessonKey)) {
      savedLessons.push(lessonKey);

      localStorage.setItem(
        "jozzyCompletedLessons",
        JSON.stringify(savedLessons)
      );
    }

    completeButton.textContent = "✓ Completed";
  });

  lessonViewer.scrollIntoView({ behavior: "smooth" });
}

