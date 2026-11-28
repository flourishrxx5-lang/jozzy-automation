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
