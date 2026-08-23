import React, { useState } from 'react';
import homeui from './assets/homeui.jpg';
import FluidBackground from './component/FluidBackground';

import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Menu, 
  X, 
  Code, 
  Database, 
  Cpu, 
  Send
} from 'lucide-react';

export default function App() {

    const [isMenuOpen,setisMenuOpen]=useState(false);


    const personalInfo = {
    name: "Sanjeev Chauhan",
    email: "sanjeevchauhan89310@gmail.com",
    phone: "8931072454",
    github: "https://github.com/Sanjeev-Chauhan7",
    githubUsername: "Sanjeev-Chauhan7",
    summary: "Backend developer and full-stack learner with strong foundations in Java, Spring Boot, Spring Security, and real-time communication systems. Experienced in building secure, scalable web applications with clean architecture, RESTful API design, and industry best practices.",
    education: {
      degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
      institution: "Dr. A.P.J. Abdul Kalam Technical University (AKTU), Uttar Pradesh",
      duration: "2022 — 2026"
    }
  };
    //project data list


    const projectList=[
        {
        title:"Real-Time Chat Application ",
        description:" A real-time full-stack chat application featuring a high-concurrency Java 17 backend with event-driven presence tracking, and a responsive React 19 UI with auto-scrolling.",
        tech:["Java 21","spring Boot","websocket","STOMP","React 19","vite"],
        github: "https://github.com/Sanjeev-Chauhan7", 
      live: "https://chat-application-4pgr.vercel.app/",
      image: "https://images.unsplash.com/photo-1611746872915-?w=600&=format&fit=crop&q=60" // Aesthetic chat layout photo
    },
    {
        title:"Employee Management System",
        description:"A secure employee portal using JWT stateless authentication and role-based access control. Implements CRUD APIs, BCrypt passwords, and department associations.",
        tech: ["Spring Boot", "Spring Security", "JWT", "Spring Data JPA", "MySQL", "React"],
        github: "https://github.com/Sanjeev-Chauhan7/Employee-Mngment", 
        live: "#",
        image: "https://images.unsplash.com/photo-1556742049-a3949b2d5e7f?w=600&auto=format&fit=crop&q=60"
    },

     {
      title: "Web Weather Application",
      description: "A responsive client-side app fetching real-time global weather updates, humidity, and forecasts utilizing OpenWeather APIs and modular layout design.",
      tech: ["JavaScript", "React", "OpenWeather API", "CSS3"],
      github: "https://github.com/Sanjeev-Chauhan7",
      live: "#",
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600&auto=format&fit=crop&q=60" // Aesthetic weather/forecast screen photo
    }
];
         

    const skillList=[{
        title:"Languages & Framework",
        icon: <Code className="w-6 h-6 text-violet-400"/>,
        skills:["core java","spring Boot","react","HTML5 & CSS3"]
    },
     {
      title: "Backend & Databases",
      icon: <Database className="w-6 h-6 text-cyan-400" />,
      skills: ["RESTful APIs", "JWT Authentication", "Spring Data JPA / Hibernate", "JSP & Servlets", "MySQL"]
    },
    {
      title: "Tools & Concepts",
      icon: <Cpu className="w-6 h-6 text-indigo-400" />,
      skills: ["Data Structures & Algorithms (DSA)", "Object-Oriented Programming (OOPS)", "Role-Based Access Control", "Git & GitHub", "Postman", "VS Code"]
    }
    ]
    

  return (
    <div className="min-h-screen selection:bg-indigo-500 selection:text-white relative">

       <FluidBackground />
    <div className="absolute top-20 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full filter blur-3xl animate-blob pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full filter blur-3xl animate-blob pointer-events-none"></div>
      <div className="absolute bottom-20 left-1/3 w-96 h-96 bg-indigo-600/10 rounded-full filter blur-3xl animate-blob pointer-events-none"></div>

       <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 bg-white-5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <a href="#home" className="text-xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-indigo-400 hover:opacity-80 transition-opacity">
            {personalInfo.name.toUpperCase()}.DEV
          </a>

          <div className="hidden md:flex space-x-8 font-medium text-slate-300 "></div> 
             <a href="#home" className="hover:text-red-900 transition-colors">Home</a>
             <a href="#about" className="hover:text-red-900 transition-colors">About</a>
             <a href="#projects" className="hover:text-red-900 transition-colors">Project</a>
             <a href="#skills" className="hover:text-red-900 transition-colors">Skill</a>

           <button className="md:hidden text-slate-300 hover:text-red-900 cursor-pointer" onClick={() => setisMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        
          </div>
          
          {/* /////////////////////////////////////////////////mobile dropdown panel /////////////////////////////////////////////////////*/}

          {isMenuOpen &&(
            <div className="md:hidden glass border-b border-white/5 py-4 px-6 flex flex-col space-y-4 text-slate-300 font-medium">
                <a href="#home" onClick={()=>setisMenuOpen(false)} className="hover:text-violet-400transition-color">Home</a>
                <a href="#about" onClick={()=>setisMenuOpen(false)} className="hover:text-violet-400transition-color">About</a>
                <a href="#projects" onClick={()=>setisMenuOpen(false)} className="hover:text-violet-400transition-color">Project</a>
                <a href="#skills" onClick={()=>setisMenuOpen(false)} className="hover:text-violet-400transition-color">Skill</a>
                <a href="#contact" onClick={()=>setisMenuOpen(false)} className="hover:text-violet-400transition-color">Contact</a>
            </div>
          )}
          </nav>

          {/* /////////////////////////////////////////////// hero section///////////////////////////////////////////// */}

          <section id="home" className="min-h-screen flex item-center justify-center pt-20 px-6">
            <div classname="max-w-4xl text-center">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-violet-500/40 bg-violet-500/10 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-6-animate-pulse-slow">
              <span> Available for Full-Time Roles</span></div>

              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mt-10 mb-6">Hi,I'm{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400">{personalInfo.name}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">I am a backend developer and full-stack learner specializing in the building secure,real-time scalable system.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center item-center ">
                <a href="#project" className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white font-medium hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-500/90 transition-all hover:-translate-y-0.5 ">View My Work</a>
                  <a href="#contact" className="px-8 py-3.5 rounded-xl border border-white/10 hover:border-violet-500/50 hover:bg-white/5 font-medium transition-all hover:-translate-y-0.5">
              Let's Connect
            </a>
              </div>
               <div className="flex justify-center space-x-6 mt-40 text-slate-400">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:text-violet-400 transition-colors">
              <Github size={22} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="hover:text-cyan-400 transition-colors">
              <Mail size={22} />
            </a>
          </div>
            </div>
          </section>

          {/* ////////////////////////////////////////////about me//////////////////////////////////////////////////////////////// */}


          <section id="about" className="py-2 px6 max-w-7xl mx-auto">

            <div className="grid md:grid-cols-2 gap-16 item-center">
              <div>
                <span className=" text-sm font-semibold tracking-wider text-violet-400 uppercase mb-3 block">My Profile</span>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
                <p className="text-slate-400 leading-relaxed mb-6">{personalInfo.summary}</p>

                {/* ////////////////////////////////////////////education box /////////////////////////////////////////*/}

                <div className="mt-7 p-6 rounded-2xl border border-white/5 bg-white/5">
                  <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider ">Education</span>
                  <h4 className="text-md font-bold text-violet-400 mt-2">{personalInfo.education.degree}</h4>
                  <p className="text-sm text-slate-300 mt-1">{personalInfo.education.institution}</p>
                  <span className="text-xs text-slate-500 block mt-2">{personalInfo.education.duration}</span>
                </div>
              </div>


               <div className="relative group">
              <div className="absolute inset-1 rounded-2xl bg gradient-to-r from-violet-500 to-indigo-500 opacity-30 blur group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-900 border border-white/10">
              <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&auto=format&fit=crop&q=80"  alt="Programming setup" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
            </div>

           
            </div>

          </section>

          {/*///////////////////////////////////////////////// project section/////////////////////////////////////////////////// */}

          <section id="projects" className="py-32 px-6 max-w-7xl mx-auto border-t border-white/5">
            <div className="text-center mb-20">
              <span  className="text-sm font-semibold tracking-wider text-violet-400 uppercase mb-3 block">Portfolio</span>
               <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
          <p className="text-slate-400 max-w-md mx-auto mt-4 text-sm">
            Here are the primary full-stack and web projects showcasing my software architecture and coding.
          </p>
            </div>

            <div className ="grid md:grid-cols-2 lg:grid-cols-3 gap-8"> {projectList.map((project,idx)=>
            <div key={idx}className="glass rounded-2xl overflow-hidden glass-hover flex flex-col group transition-all duration-300">
              <div className="aspect-video w-full overflow-hidden bg-slate-900 border border-white/5">
              <img src="{project.image} " alt="{project.title} " className="w-full h-full object-cover group-hover:scale-105 transition- transform duration-500"/>
              </div>  
                  
              <div className=" p-6 flex-1 flex flex-col">
                <h3  className=" text-xl font-bold mb-2 text-white group-hover:text-violet-400 transition-colors">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t,i)=>(
                  <span key={i} className=" text-xs px-2.5 py-1 rounded-md bg-white-/5 border border-white/20 text-slate-300" >{t}</span>
                ))}
                </div>
                <div className="flex item-center space-x-4 text-sm font-semibold pt-4 border-t border-white/7">
                <a href={project.github} target="_blank" rel="noreferrer" className=" flex item-center text-slate-300 hover:text-white transition-colors gap-1.5"> 
                  <Github size={16}/></a>
                  <a href={project.live} target="_blank" rel="noreferrer" className=" flex item-center text-violet-400 hover:text-violet-300 transition-colors gap-1.5 ml-auto">
                    <ExternalLink size={17}/>Live demo</a>
               </div>
                </div> 
                   </div>
                )}
            </div> 
          </section>

          {/*/////////////////////////////////////////////// skills &  tools////////////////////////////////////////// */}

          <section id ="skills" className="py-32 px-6 max-w-7xl mx-auto border-t border-white/7">

          <div className="text-center mb-20">
            <span className=" text-sm font-semibold text-violet-400 tracking-wider uppercase mb-3 block">Experties
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">skills & Technologies</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skillList.map((category, idx) => ( 
                <div key={idx} className="glass rounded-2xl p-8 glass-hover transition-all duration-300 ">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 border border-white/10 rounded-xl bg-white/5"> {category.icon}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                    </div>
                  </div>
                  <ul className="space-y-3.5">
                    {category.skills.map((skill, sidx) => (
                      <li key={sidx} className="flex items-center gap-3 text-sm text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-500"></span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

           <section id="contact" className="py-32 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="max-w-2xl mx-auto glass rounded-3xl p-8 md:p-12 relative overflow-hidden border border-white/10">
          
          <div className="text-center mb-10">
            <span className="text-sm font-semibold tracking-wider text-violet-400 uppercase mb-2 block">Contact</span>
            <h2 className="text-3xl font-bold">Get In Touch</h2>
            <p className="text-slate-400 text-sm mt-3">
              Have an open role, project opportunity, or question? Send me a message!
            </p>
          </div>
          <form className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-violet-500 focus:bg-slate-900/50 focus:ring-1 focus:ring-violet-500 outline-none text-sm transition-all placeholder:text-slate-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-violet-500 focus:bg-slate-900/50 focus:ring-1 focus:ring-violet-500 outline-none text-sm transition-all placeholder:text-slate-600"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Message</label>
              <textarea 
                rows="5" 
                placeholder="Write your message here..." 
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-violet-500 focus:bg-slate-900/50 focus:ring-1 focus:ring-violet-500 outline-none text-sm transition-all placeholder:text-slate-600 resize-none"
              ></textarea>
            </div>
            <button 
              type="button" 
              className="w-full py-4 bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-600 hover:to-indigo-600 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20 active:scale-95 cursor-pointer"
            >
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>
      </section>
      {/* Footer Details */}
      <footer className="py-12 border-t border-white/5 text-center text-xs text-slate-500 bg-slate-950">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        <p className="mt-2 text-slate-600">Built with React, Tailwind CSS, & Lucide Icons.</p>
      </footer>

    </div>

    
  );
}
