import { useState } from "react"
import { motion } from "framer-motion"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { SiLeetcode, SiCodeforces } from "react-icons/si"

export default function App() {

  const [activeTab, setActiveTab] = useState("projects")

  return (
    <div className="relative gradient-bg min-h-screen text-white">

      <div className="absolute inset-0 grid-overlay pointer-events-none" />

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full backdrop-blur-md bg-black/30 border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Deepa Choudhary
          </h1>

          <div className="space-x-8 hidden md:flex text-gray-300">
            <a href="#about" className="hover:text-purple-400">About</a>
            <a href="#portfolio" className="hover:text-purple-400">Portfolio</a>
            <a href="#contact" className="hover:text-purple-400">Contact</a>
          </div>
        </div>
      </nav>

      {/* ABOUT SECTION */}
      <section id="about" className="pt-40 pb-32 px-8 max-w-6xl mx-auto text-center">

        <h2 className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          About Me
        </h2>

        <p className="mt-8 text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
          Hello, I'm <span className="text-purple-400 font-semibold">Deepa Choudhary</span>, 
          passionate about building scalable full-stack applications. 
          With 1200+ DSA problems solved across platforms, I continuously explore 
          modern technologies to refine my skills and build impactful digital solutions.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex justify-center gap-6">
          <a href="/resume.pdf" target="_blank">
            <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl shadow-lg">
              Download CV
            </button>
          </a>

          <a href="#portfolio">
            <button className="px-6 py-3 border border-purple-400 rounded-xl hover:bg-purple-500/20 transition">
              View Projects
            </button>
          </a>
        </div>

        {/* STATS CARDS */}
        <div className="mt-20 grid md:grid-cols-3 gap-10">

          <div className="p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl">
            <h3 className="text-4xl font-bold text-purple-400">2</h3>
            <p className="mt-4 text-gray-400">Total Projects</p>
          </div>

          <div className="p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl">
            <h3 className="text-4xl font-bold text-purple-400">2</h3>
            <p className="mt-4 text-gray-400">Certificates</p>
          </div>

          <div className="p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl">
            <h3 className="text-4xl font-bold text-purple-400">1200+</h3>
            <p className="mt-4 text-gray-400">DSA Problems Solved</p>
          </div>

        </div>

      </section>

      {/* PORTFOLIO SHOWCASE */}
      <section id="portfolio" className="py-32 px-8 max-w-7xl mx-auto">

        <h2 className="text-6xl font-bold text-center bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Portfolio Showcase
        </h2>

        <p className="text-center text-gray-400 mt-6 max-w-3xl mx-auto">
          Explore my journey through projects, certifications and technical expertise.
        </p>

        {/* TABS */}
        <div className="mt-16 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex justify-center gap-6">

          {["projects", "certificates", "tech"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-4 rounded-2xl capitalize transition ${
                activeTab === tab
                  ? "bg-gradient-to-r from-purple-600 to-blue-600"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {tab === "tech" ? "Tech Stack" : tab}
            </button>
          ))}

        </div>

        {/* CONTENT */}
        <div className="mt-16">

          {activeTab === "projects" && (
            <div className="grid md:grid-cols-2 gap-10">

              <div className="p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl">
                <h3 className="text-2xl font-bold text-purple-400">
                  Ecomart – E-Commerce App
                </h3>
                <p className="mt-4 text-gray-400">
                  Full-stack e-commerce platform with secure authentication and optimized APIs.
                </p>
                <a
                  href="https://github.com/Deepachoudhary2604/ecom_app"
                  target="_blank"
                  className="inline-block mt-4 text-purple-400 hover:underline"
                >
                  View GitHub →
                </a>
              </div>

              <div className="p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl">
                <h3 className="text-2xl font-bold text-purple-400">
                  AI Resume Builder
                </h3>
                <p className="mt-4 text-gray-400">
                  AI-driven resume builder with secure authentication and dynamic templates.
                </p>
              </div>

            </div>
          )}

          {activeTab === "certificates" && (
            <div className="grid md:grid-cols-2 gap-10">

              <div className="p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl">
                <h3 className="text-2xl font-bold text-purple-400">
                  Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate
                </h3>
                
                <a
                  href="/oracle2.pdf"
                  target="_blank"
                  className="inline-block mt-4 text-purple-400 hover:underline"
                >
                  View Certificate →
                </a>
              </div>

              <div className="p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl">
                <h3 className="text-2xl font-bold text-purple-400">
                  Full Stack Web Development Internship – Edureka
                </h3>
                <a
                  href="/edureka.pdf"
                  target="_blank"
                  className="inline-block mt-4 text-purple-400 hover:underline"
                >
                  View Certificate →
                </a>
              </div>

            </div>
          )}

          {activeTab === "tech" && (
            <div className="grid md:grid-cols-3 gap-10">

              {[
                "Java", "React", "SQL", "MongoDB",
                "NodeJS", "ExpressJS", "JavaScript",
                "HTML", "CSS", "Python"
              ].map(skill => (
                <div
                  key={skill}
                  className="p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl"
                >
                  <h3 className="text-2xl font-semibold text-purple-400">
                    {skill}
                  </h3>
                </div>
              ))}

            </div>
          )}

        </div>

      </section>

      {/* CONTACT */}
      <section id="contact" className="py-32 px-8 text-center">

        <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Connect With Me
        </h2>

        <p className="text-gray-400 mt-4">
          Let's connect and build something amazing 🚀
        </p>

        <div className="mt-12 flex justify-center gap-12 text-4xl text-gray-400">

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/deepa-choudhary-b5a403298"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-400 hover:scale-110 transition duration-300"
          >
            <FaLinkedin />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Deepachoudhary2604"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-400 hover:scale-110 transition duration-300"
          >
            <FaGithub />
          </a>

          {/* LeetCode */}
          <a
            href="https://leetcode.com/u/deepa_choudhary/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-400 hover:scale-110 transition duration-300"
          >
            <SiLeetcode />
          </a>

          {/* Codeforces */}
          <a
            href="https://codeforces.com/profile/deepa.ch2604"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 hover:scale-110 transition duration-300"
          >
            <SiCodeforces />
          </a>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center text-gray-500 border-t border-white/10">
        © 2026 Deepa Choudhary - All Rights Reserved
      </footer>

    </div>
  )
}

