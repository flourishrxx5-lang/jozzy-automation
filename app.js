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
    <h2>${moduleTitle}</h2>
    <p><strong>${schoolTitle}</strong></p>

    <h3>Welcome to this lesson</h3>
    <p>You are now learning with JOZZY AUTOMATION.</p>

    <h3>Lesson Overview</h3>
    <p>This lesson will introduce you to ${moduleTitle} and explain its importance.</p>

    <h3>What You Will Learn</h3>
    <ul>
      <li>Understand the basic concepts.</li>
      <li>Learn important terms and principles.</li>
      <li>Explore practical examples.</li>
      <li>Apply what you have learned.</li>
    </ul>

    <button onclick="document.getElementById('lessonViewer').hidden = true">
      Close Lesson
    </button>
  `;

  lessonViewer.scrollIntoView({ behavior: "smooth" });
}