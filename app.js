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
    title: "AI & Artificial Intelligence",
    description: "Learn how to use AI tools to solve problems and build income opportunities.",
    modules: ["AI Fundamentals", "AI Tools", "Prompt Engineering", "AI Projects"]
  },
  {
    title: "AI Filmmaking & Content Creation",
    description: "Create videos, stories, images and engaging digital content with AI.",
    modules: ["Storytelling", "AI Images", "AI Video", "Content Production"]
  },
  {
    title: "YouTube Automation",
    description: "Build and grow YouTube channels with effective content systems.",
    modules: ["Channel Setup", "Niche Research", "Video Production", "Growth & Monetization"]
  },
  {
    title: "Digital Marketing & Sales",
    description: "Learn how to attract customers, market products and make sales.",
    modules: ["Marketing Basics", "Customer Psychology", "Copywriting", "Sales Funnels"]
  },
  {
    title: "Freelancing & Remote Work",
    description: "Turn valuable skills into paid services for clients.",
    modules: ["Choosing a Skill", "Portfolio Building", "Finding Clients", "Client Management"]
  },
  {
    title: "Business & Entrepreneurship",
    description: "Learn how to build, manage and grow a real business.",
    modules: ["Business Ideas", "Market Research", "Business Models", "Scaling"]
  },
  {
    title: "Automation & Productivity",
    description: "Build systems that reduce repetitive work and save time.",
    modules: ["Automation Basics", "No-Code Tools", "Workflow Design", "Practical Projects"]
  },
  {
    title: "Digital Products & E-commerce",
    description: "Create and sell digital and physical products online.",
    modules: ["Product Research", "Product Creation", "Online Stores", "Customer Experience"]
  },
  {
    title: "Money & Financial Skills",
    description: "Understand pricing, budgeting, profit and business finance.",
    modules: ["Money Management", "Pricing", "Profit & Loss", "Financial Planning"]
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

  lessonViewer.innerHTML = `
  <div style="background:linear-gradient(135deg,#101b3c,#34216b);color:white;padding:25px;border-radius:18px;margin-bottom:22px;">
  <p style="color:#a9b9ff;font-weight:bold;">JOZZY AUTOMATION • BEGINNER LEVEL</p>
  <h2 style="font-size:28px;">What Is Artificial Intelligence?</h2>
  <p>Welcome to your first AI lesson. Discover how intelligent technology works and how you can use it to create opportunities.</p>
  <span style="background:#6548c8;padding:7px 12px;border-radius:20px;">Lesson 01</span>
</div>

<h3>🎯 Lesson Objectives</h3>
<p>By the end of this lesson, you should be able to:</p>
<ul>
  <li>Explain what Artificial Intelligence means.</li>
  <li>Identify everyday examples of AI.</li>
  <li>Understand how AI helps people solve problems.</li>
  <li>Recognise opportunities to use AI in business and content creation.</li>
</ul>

<div style="background:#eef2ff;padding:20px;border-radius:16px;color:#172554;margin:20px 0;">
  <h3>🧠 What Is Artificial Intelligence?</h3>
  <p>Artificial Intelligence, commonly called AI, is technology that enables computers and machines to perform tasks that normally require human intelligence.</p>
  <p>These tasks can include understanding language, recognising images, identifying patterns, generating content and making predictions.</p>
  <p><strong>In simple words:</strong> AI helps machines perform certain intelligent tasks that people would otherwise have to do themselves.</p>
</div>

<h3>📊 How AI Works</h3>
<div style="background:#111827;padding:20px;border-radius:16px;color:white;text-align:center;">
  <div style="background:#263c70;padding:15px;border-radius:12px;">
    <h3>1. INPUT</h3>
    <p>You give the AI information or instructions.</p>
  </div>
  <p style="font-size:25px;">⬇️</p>
  <div style="background:#49318c;padding:15px;border-radius:12px;">
    <h3>2. PROCESSING</h3>
    <p>The AI analyses information using patterns it has learned.</p>
  </div>
  <p style="font-size:25px;">⬇️</p>
  <div style="background:#12665e;padding:15px;border-radius:12px;">
    <h3>3. OUTPUT</h3>
    <p>The AI produces a response, prediction or result.</p>
  </div>
</div>

<h3>🌍 AI in Everyday Life</h3>
<p>You may already use AI without realising it.</p>

<div style="background:#fff7ed;padding:18px;border-radius:15px;color:#431407;margin:12px 0;">
  <h3>📱 Smartphones</h3>
  <p>Face recognition can help identify the owner of a phone. Voice assistants can understand spoken instructions.</p>
</div>

<div style="background:#ecfeff;padding:18px;border-radius:15px;color:#164e63;margin:12px 0;">
  <h3>🎬 Content Creation</h3>
  <p>AI tools can help creators generate images, write scripts, produce videos and develop creative ideas.</p>
</div>

<div style="background:#f5f3ff;padding:18px;border-radius:15px;color:#3b0764;margin:12px 0;">
  <h3>🛒 Online Shopping</h3>
  <p>Shopping platforms can use AI to recommend products based on customer interests and previous activity.</p>
</div>

<h3>💼 How Can AI Create Opportunities?</h3>
<ul>
  <li>Creating and selling digital products.</li>
  <li>Producing videos for YouTube and social media.</li>
  <li>Helping businesses with customer support.</li>
  <li>Offering AI-assisted design and writing services.</li>
  <li>Automating repetitive business tasks.</li>
</ul>

<div style="background:#102d27;color:white;padding:20px;border-radius:16px;margin:20px 0;">
  <h3>📝 Practical Activity</h3>
  <p>Imagine you own a small clothing business.</p>
  <p>Write down three ways AI could help you run that business more efficiently.</p>
  <p><strong>Example:</strong> AI could help create product descriptions for your clothes.</p>
</div>

<div style="background:#fff7ed;color:#431407;padding:20px;border-radius:16px;">
  <h3>⭐ Key Takeaways</h3>
  <ul>
    <li>AI stands for Artificial Intelligence.</li>
    <li>AI can analyse information and generate useful outputs.</li>
    <li>AI is already used in everyday activities.</li>
    <li>People can use AI to improve productivity and build businesses.</li>
  </ul>
</div>

<button onclick="document.getElementById('lessonViewer').hidden = true">
  Close Lesson
</button>
  `;

  lessonViewer.scrollIntoView({ behavior: "smooth" });
}