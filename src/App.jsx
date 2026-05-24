import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  SiPython,
  SiReact,
  SiTailwindcss,
  SiSelenium,
  SiMongodb,
  SiMysql,
  SiGithub,
  SiC,
  SiFastapi,
} from "react-icons/si";
import { BsDatabaseFill } from "react-icons/bs";

const projects = [
  {
    title: "LinkedIn Job Automation Bot",
    image: "/images/chatbot.png",
    desc: "Automated LinkedIn job-search workflows using Selenium and FastAPI.",
    tech: ["Python", "Selenium", "FastAPI", "Automation"],
    github: "https://github.com/parnapallimunicharitha-crypto/linkedin-job-bot",
    live: "#",
    caseStudy: {
      problem:
        "Job searching on LinkedIn involves repetitive actions like opening job cards, checking recent postings, and searching roles daily.",
      solution:
        "Built a Selenium automation bot controlled through FastAPI routes to automate LinkedIn job-search workflows.",
      features: [
        "Automated job discovery",
        "LinkedIn browser interaction",
        "FastAPI backend integration",
        "Chrome debugging support",
        "Real-time execution logs",
      ],
      workflow: "User → FastAPI Route → Selenium Bot → LinkedIn → Job Interaction",
      learnings:
        "Improved my understanding of browser automation, backend APIs, Selenium waits, and debugging workflows.",
      future:
        "AI job recommendations, resume-job matching, auto-apply workflow, and notifications.",
    },
  },
  {
    title: "WhatsApp Fake Message Detector",
    image: "/images/whtsapp_spam.png",
    desc: "Detects suspicious WhatsApp messages using NLP basics and risk scoring.",
    tech: ["Python", "FastAPI", "MongoDB", "NLP"],
    github: "https://github.com/parnapallimunicharitha-crypto/whatsapp-fake-detector",
    live: "#",
    caseStudy: {
      problem:
        "Fake forwards and misleading messages can spread confusion and panic among users.",
      solution:
        "Created a backend system that analyzes messages and generates risk levels using NLP-based logic.",
      features: [
        "Suspicious message detection",
        "Risk score generation",
        "FastAPI backend",
        "MongoDB storage",
        "Real-time message analysis",
      ],
      workflow: "Message → NLP Processing → Risk Analysis → Prediction",
      learnings:
        "Learned NLP basics, backend message processing, risk scoring, and social-impact system design.",
      future:
        "Advanced AI classification, multilingual support, WhatsApp bot integration, and browser extension.",
    },
  },
  {
    title: "Smart Food Cart Website",
    image: "/images/food_web.png",
    desc: "Responsive food ordering concept website with menu, cart UI, payment selection, and contact form.",
    tech: ["HTML", "CSS", "Responsive UI"],
    github: "https://github.com/parnapallimunicharitha-crypto/Food-ordering-website",
    live: "#",
    caseStudy: {
      problem:
        "Local food businesses need attractive and responsive websites to showcase food items and services effectively.",
      solution:
        "Designed a responsive food ordering concept website with menu browsing, cart UI, order placement flow, payment method selection, and contact form sections.",
      features: [
        "Responsive food website layout",
        "Menu browsing and cart interface",
        "Place Order button flow",
        "Payment method selection UI for Paytm and Google Pay",
        "Contact form with user name, email, and message",
        "Traditional Indian aesthetic",
        "Smooth navigation",
        "Mobile-friendly experience",
        "Business contact information section",
      ],
      workflow:
        "User → Browse Menu → Add Items to Cart → Place Order → Select Payment Method → Submit Contact Details",
      learnings:
        "Improved my understanding of responsive web design, cart UI structure, form design, user flow, and frontend development.",
      future:
        "Real payment gateway integration, backend order storage, admin dashboard, AI food recommendations, and real-time order tracking.",
    },
  },
];

const skills = [
  { name: "Python", icon: <SiPython />, color: "text-yellow-500" },
  { name: "React", icon: <SiReact />, color: "text-cyan-500" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-sky-500" },
  { name: "Selenium", icon: <SiSelenium />, color: "text-green-500" },
  { name: "MongoDB", icon: <SiMongodb />, color: "text-green-600" },
  { name: "MySQL", icon: <SiMysql />, color: "text-blue-500" },
  { name: "GitHub", icon: <SiGithub />, color: "text-gray-800" },
  { name: "DBMS", icon: <BsDatabaseFill />, color: "text-purple-500" },
  { name: "C", icon: <SiC />, color: "text-blue-700" },
  { name: "FastAPI", icon: <SiFastapi />, color: "text-emerald-500" },
];

function App() {
  const [dark, setDark] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [typedName, setTypedName] = useState("");

  const fullName = "Parnapalli Muni Charitha";

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_31db1kd",
        "template_2kqks97",
        e.target,
        "75Dx2TqleIZSkwgdZ"
      )
      .then(() => {
        alert("Message sent successfully ✅");
        e.target.reset();
      })
      .catch((error) => {
        console.log(error);
        alert("Something went wrong ❌");
      });
  };

  useEffect(() => {
    let i = 0;

    const timer = setInterval(() => {
      setTypedName(fullName.slice(0, i + 1));
      i++;
      if (i === fullName.length) clearInterval(timer);
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const theme = dark
    ? "bg-[#070B16] text-white"
    : "bg-[#F8FAFF] text-[#111827]";

  const section = dark ? "bg-[#0D1324]" : "bg-[#EEF4FF]";
  const card = dark
    ? "bg-white/5 border-white/10"
    : "bg-white border-slate-200 shadow-xl";
  const subText = dark ? "text-gray-400" : "text-gray-600";

  return (
    <div className={`min-h-screen ${theme} transition-all duration-500`}>
      <nav
        className={`fixed top-0 w-full z-50 backdrop-blur-md border-b ${
          dark
            ? "bg-[#070B16]/80 border-white/10"
            : "bg-white/80 border-slate-200"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-xl text-cyan-500">Charitha Portfolio</h1>

          <div className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#about" className="hover:text-cyan-500">About</a>
            <a href="#projects" className="hover:text-cyan-500">Projects</a>
            <a href="#skills" className="hover:text-cyan-500">Skills</a>
            <a href="#education" className="hover:text-cyan-500">Education</a>
            <a href="#contact" className="hover:text-cyan-500">Contact</a>
          </div>

          <button
            onClick={() => setDark(!dark)}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold hover:scale-105 transition"
          >
            {dark ? "Light ☀️" : "Dark 🌙"}
          </button>
        </div>
      </nav>

      <section className="min-h-screen flex items-center px-6 pt-24 relative overflow-hidden">
        <div className="absolute w-80 h-80 bg-cyan-400/30 rounded-full blur-[130px] top-20 left-10"></div>
        <div className="absolute w-80 h-80 bg-purple-500/30 rounded-full blur-[130px] bottom-20 right-10"></div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center relative z-10">
          <div>
            <p className="text-cyan-500 font-bold mb-4 text-lg">Hi, I’m</p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight min-h-[150px]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
                {typedName}
              </span>
              <span className="text-cyan-400 animate-pulse">|</span>
            </h1>

            <h2 className="text-2xl mt-6 font-semibold">
              Software Developer & Automation Enthusiast
            </h2>

            <p className={`${subText} mt-6 leading-8 max-w-xl`}>
              Focused on building modern web applications, automation workflows,
              and practical software projects using Python, React, FastAPI,
              Selenium, and clean UI design.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a href="#projects" className="px-7 py-3 rounded-xl bg-cyan-500 text-black font-bold hover:scale-105 hover:bg-cyan-400 transition">
                View Projects
              </a>

            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute w-80 h-80 bg-cyan-400/30 rounded-full blur-[120px]"></div>

            <div className="relative group">
              <img
                src="/images/girl_prf.png"
                alt="Professional Developer"
                className="w-[340px] md:w-[430px] object-contain transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-3 drop-shadow-[0_20px_50px_rgba(59,130,246,0.35)]"
              />

              <div className="absolute top-5 -left-8 bg-white text-[#111827] shadow-xl px-4 py-2 rounded-2xl animate-bounce">
                🚀 Fresher Developer
              </div>

              <div className="absolute bottom-8 -right-8 bg-white text-[#111827] shadow-xl px-4 py-2 rounded-2xl">
                💼 Open to Internships
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className={`py-24 px-6 ${section}`}>
        <h2 className="text-4xl font-bold text-center mb-6">About Me</h2>
        <div className="w-20 h-1 bg-cyan-500 mx-auto mb-10"></div>

        <p className={`${subText} max-w-4xl mx-auto text-center leading-8 text-lg`}>
          I’m a Computer Science student interested in modern web technologies,
          automation, and software development. I enjoy building practical
          applications with clean design and user-focused experiences.
        </p>
      </section>

      <section id="projects" className="py-24 px-6">
        <h2 className="text-4xl font-bold text-center mb-6">Featured Projects</h2>
        <div className="w-20 h-1 bg-purple-500 mx-auto mb-14"></div>

        <div className="max-w-6xl mx-auto grid gap-10">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`grid md:grid-cols-2 gap-8 items-center rounded-3xl border p-6 ${card} hover:border-cyan-400 hover:scale-[1.01] transition`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="rounded-2xl w-full h-64 object-cover"
              />

              <div>
                <h3 className="text-3xl font-bold text-cyan-500 mb-4">
                  {project.title}
                </h3>

                <p className={`${subText} leading-8`}>{project.desc}</p>

                <div className="flex flex-wrap gap-3 mt-6">
                  {project.tech.map((item) => (
                    <span key={item} className="px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-500 text-sm font-semibold">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 mt-8">
                  <a href={project.github} target="_blank" rel="noreferrer" className="px-5 py-2 rounded-lg bg-purple-500 text-white hover:bg-purple-400 transition inline-block">
                    GitHub
                  </a>

     
                  <button onClick={() => setSelectedProject(project)} className="px-5 py-2 rounded-lg border border-cyan-400 hover:bg-cyan-500 hover:text-black transition">
                    Case Study
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="skills" className={`py-24 px-6 ${section}`}>
        <h2 className="text-4xl font-bold text-center mb-4">Technical Skills</h2>
        <p className={`${subText} text-center mb-14`}>
          Tools and technologies I use to build practical software projects.
        </p>

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className={`group p-8 rounded-3xl border ${card} hover:border-cyan-400 hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 text-center`}
            >
              <div className={`flex justify-center text-5xl mb-5 ${skill.color} group-hover:scale-125 transition-all duration-500`}>
                {skill.icon}
              </div>

              <h3 className="font-semibold text-lg">{skill.name}</h3>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mt-12 flex flex-wrap justify-center gap-3">
          {[
            "Responsive UI",
            "REST APIs",
            "Automation Workflows",
            "Database Basics",
            "Problem Solving",
            "Frontend Design",
          ].map((item) => (
            <span key={item} className="px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-500 font-semibold">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section id="education" className="py-24 px-6">
        <h2 className="text-4xl font-bold text-center mb-14">Education & Highlights</h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          <div className={`p-6 rounded-3xl border ${card}`}>
            <h3 className="text-xl font-bold text-cyan-500 mb-3">Education</h3>
            <p className={subText}>B.Tech, Computer Science Engineering</p>
            <p className={subText}>Sri Venkateswara College of Engineering, Tirupati</p>
            <p className="font-bold mt-3 text-purple-500">CGPA: 8.64</p>
          </div>

          <div className={`p-6 rounded-3xl border ${card}`}>
            <h3 className="text-xl font-bold text-cyan-500 mb-3">Current Focus</h3>
            <p className={subText}>
              Building modern web applications, automation workflows,
              and practical software projects using React, FastAPI,
              and clean responsive design.
            </p>
          </div>

          <div className={`p-6 rounded-3xl border ${card}`}>
            <h3 className="text-xl font-bold text-cyan-500 mb-3">Available For</h3>
            <p className={subText}>
              Internships, fresher opportunities, software development projects,
              and collaborative technology-driven roles.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className={`py-24 px-6 ${section}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-cyan-500 font-semibold mb-3">Get In Touch</p>
            <h2 className="text-4xl font-bold mb-4">Let’s Connect</h2>
            <p className={`${subText} max-w-2xl mx-auto leading-8`}>
              I’m actively seeking opportunities where I can contribute to
              real-world software and automation projects while continuing to
              grow as a developer.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className={`rounded-3xl border p-8 ${card}`}>
              <h3 className="text-2xl font-bold mb-4">
                Let’s Build Something Meaningful
              </h3>

              <p className={`${subText} mb-8 leading-7`}>
                I’m open to internship and fresher opportunities in software
                development, automation, web development, and backend-related roles.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <a href="mailto:parnapallimunicharitha@gmail.com" className={`p-5 rounded-2xl border ${card} hover:scale-105 hover:border-cyan-400 transition`}>
                  <h4 className="font-bold text-cyan-500">Email</h4>
                  <p className={`text-sm mt-3 break-words ${subText}`}>
                    parnapallimunicharitha@gmail.com
                  </p>
                </a>

                <a href="tel:+918074775968" className={`p-5 rounded-2xl border ${card} hover:scale-105 hover:border-cyan-400 transition`}>
                  <h4 className="font-bold text-cyan-500">Phone</h4>
                  <p className={`text-sm mt-3 ${subText}`}>+91 80747 75968</p>
                </a>

                <a href="https://www.linkedin.com/in/muni-charitha-parnapalli-110a662a4/" target="_blank" rel="noreferrer" className={`p-5 rounded-2xl border ${card} hover:scale-105 hover:border-cyan-400 transition`}>
                  <h4 className="font-bold text-cyan-500">LinkedIn</h4>
                  <p className={`text-sm mt-3 ${subText}`}>Connect Professionally</p>
                </a>

                <a href="https://github.com/parnapallimunicharitha-crypto" target="_blank" rel="noreferrer" className={`p-5 rounded-2xl border ${card} hover:scale-105 hover:border-cyan-400 transition`}>
                  <h4 className="font-bold text-cyan-500">GitHub</h4>
                  <p className={`text-sm mt-3 ${subText}`}>View My Projects</p>
                </a>
              </div>
            </div>

            <form onSubmit={sendEmail} className={`rounded-3xl border p-8 ${card}`}>
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>

              <div className="grid gap-5">
                <input name="from_name" type="text" required placeholder="Your Name" className="w-full px-5 py-4 rounded-xl border border-slate-300 bg-transparent outline-none focus:border-cyan-400" />

                <input name="from_email" type="email" required placeholder="Your Email" className="w-full px-5 py-4 rounded-xl border border-slate-300 bg-transparent outline-none focus:border-cyan-400" />

                <textarea name="message" rows="5" required placeholder="Your Message" className="w-full px-5 py-4 rounded-xl border border-slate-300 bg-transparent outline-none focus:border-cyan-400 resize-none"></textarea>

                <button type="submit" className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold hover:scale-105 transition">
                  Send Message
                </button>
              </div>

              <p className={`${subText} text-sm mt-5`}>
                Your message will be sent directly to my email.
              </p>
            </form>
          </div>
        </div>
      </section>

      {selectedProject && (
        <div onClick={() => setSelectedProject(null)} className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center px-4">
          <div onClick={(e) => e.stopPropagation()} className={`${card} border rounded-3xl max-w-3xl w-full p-8 relative max-h-[90vh] overflow-y-auto`}>
            <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-5 text-3xl font-bold text-cyan-500 hover:scale-110 transition">
              ×
            </button>

            <h2 className="text-3xl font-bold text-cyan-500 mb-4">
              {selectedProject.title}
            </h2>

            <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-64 object-cover rounded-2xl mb-6" />

            <CaseBlock title="Problem Statement" text={selectedProject.caseStudy.problem} />
            <CaseBlock title="Solution" text={selectedProject.caseStudy.solution} />

            <div className="mt-6">
              <h3 className="text-xl font-bold text-purple-500 mb-3">Key Features</h3>
              <ul className={`${subText} list-disc pl-6 space-y-2`}>
                {selectedProject.caseStudy.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <CaseBlock title="Workflow" text={selectedProject.caseStudy.workflow} />
            <CaseBlock title="What I Learned" text={selectedProject.caseStudy.learnings} />
            <CaseBlock title="Future Improvements" text={selectedProject.caseStudy.future} />
          </div>
        </div>
      )}
    </div>
  );
}

function CaseBlock({ title, text }) {
  return (
    <div className="mt-6">
      <h3 className="text-xl font-bold text-purple-500 mb-2">{title}</h3>
      <p className="leading-8 text-gray-500">{text}</p>
    </div>
  );
}

export default App;