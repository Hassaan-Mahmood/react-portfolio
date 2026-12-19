import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

let navLinks = [
  { id: 1, label: "Home", href: "#home" },
  { id: 2, label: "About", href: "#about" },
  { id: 3, label: "Skills", href: "#skills" },
  { id: 4, label: "Projects", href: "#projects" },
  { id: 5, label: "Contact", href: "#contact" },
];

let education = [
  {
    id: 1,
    degree: "Modern Web Application Development",
    school: "SMIT (Saylani Mass IT Training), Karachi — Batch 23",
    years: "2026",
  },
  {
    id: 2,
    degree: "Associate Degree of Science (ADS)",
    school: "Shah Abdul Latif University, Khairpur",
    years: "2024–2026",
  },
  {
    id: 3,
    degree: "Intermediate Pre-Engineering",
    school: "Govt Boys Higher Secondary School, Khanpur Mahar",
    years: "2021–2023",
  },
];

let experience = [
  { id: 1, text: "Frontend development training at SMIT, building projects with HTML, CSS, JavaScript and React." },
  { id: 2, text: "Built practice projects like a todo app, quiz app and portfolio websites, deployed on Vercel and Netlify." },
  { id: 3, text: "Offering frontend website services on Fiverr as hassaanjan." },
];

let skills = [
  { id: 1, name: "HTML", level: 90 },
  { id: 2, name: "CSS", level: 85 },
  { id: 3, name: "JavaScript", level: 80 },
  { id: 4, name: "React", level: 70 },
  { id: 5, name: "Bootstrap", level: 80 },
  { id: 6, name: "Tailwind CSS", level: 70 },
  { id: 7, name: "Vite", level: 75 },
  { id: 8, name: "TypeScript (Basic)", level: 50 },
];

let projects = [
  {
    id: 1,
    title: "Todo App",
    description: "A todo app built with React and Vite to add, complete and delete daily tasks.",
    technologies: "React, Vite, CSS",
    github: "https://github.com/Hassaan-Mahmood/Todo-App-React",
  },
  {
    id: 2,
    title: "HCM Lite",
    description: "A small human capital management system for managing employee records.",
    technologies: "HTML, CSS, JavaScript",
    github: "https://github.com/Hassaan-Mahmood",
  },
  {
    id: 3,
    title: "MCQ Quiz App",
    description: "A quiz app with multiple choice questions and instant result at the end.",
    technologies: "HTML, CSS, JavaScript",
    github: "https://github.com/Hassaan-Mahmood",
  },
  {
    id: 4,
    title: "Periodic Table Layout",
    description: "A complete periodic table layout made with HTML and CSS grid.",
    technologies: "HTML, CSS",
    github: "https://github.com/Hassaan-Mahmood",
    live: "https://periodic-table-layout-pi.vercel.app",
  },
  {
    id: 5,
    title: "Hello World",
    description: "My first public GitHub repository, where my coding journey on GitHub started.",
    technologies: "GitHub",
    github: "https://github.com/Hassaan-Mahmood/Hello-World",
  },
];

let socials = [
  { id: 1, label: "GitHub", href: "https://github.com/Hassaan-Mahmood" },
  { id: 2, label: "LinkedIn", href: "https://www.linkedin.com/in/hassaan-mahmood007/" },
  { id: 3, label: "Fiverr", href: "https://www.fiverr.com/hassaanjan" },
];

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "app dark" : "app"}>
      <Header
        name="Hassaan Mahmood"
        links={navLinks}
        dark={dark}
        onToggle={() => setDark(!dark)}
      />
      <Hero
        name="Hassaan Mahmood"
        title="Frontend Developer"
        intro="I am a frontend developer from Karachi, Pakistan. I build responsive websites with HTML, CSS, JavaScript and React, and I am learning React to start my career as a junior frontend developer."
      />
      <About
        bio="I am a web development student at SMIT (Saylani Mass IT Training) in Karachi, studying Modern Web Application Development. I enjoy building clean and responsive user interfaces, and I practice daily by making small projects and pushing them to GitHub."
        education={education}
        experience={experience}
      />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Contact email="hassaan2980@gmail.com" socials={socials} />
      <Footer name="Hassaan Mahmood" socials={socials} />
    </div>
  );
}

export default App;
