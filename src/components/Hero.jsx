import React, { useEffect, useState } from "react";
import "../styles/hero.css";

const Hero = () => {
  const [codeSnippets, setCodeSnippets] = useState([]);

  useEffect(() => {
    // Daftar potongan kode random
    const snippets = [
      'console.log("Hello World!");',
      'const 🚀 = "React";',
      "npm start",
      'git commit -m "🔥"',
      "<div>JSX rocks!</div>",
      "useState hook",
      "props => component",
      "{} // object",
      "=> arrow function",
      "useEffect(() => {})",
      "return <App />",
      'import React from "react"',
      "npx create-react-app",
      "function Component() {}",
      'className="hero"',
      "flex justify-center",
      "async/await",
      "try { code() } catch(e)",
      "// TODO: build awesome app",
      "💻 Code is poetry",
    ];

    // Generate 20 partikel dengan posisi random
    const particles = [];
    for (let i = 0; i < 20; i++) {
      particles.push({
        id: i,
        text: snippets[Math.floor(Math.random() * snippets.length)],
        left: Math.random() * 100, // vw
        delay: Math.random() * 15, // detik
        duration: 12 + Math.random() * 10,
        fontSize: 0.7 + Math.random() * 0.6,
      });
    }
    setCodeSnippets(particles);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="hero">
      {/* Floating code particles */}
      {codeSnippets.map((snippet) => (
        <div
          key={snippet.id}
          className="code-particle"
          style={{
            left: `${snippet.left}%`,
            animationDelay: `${snippet.delay}s`,
            animationDuration: `${snippet.duration}s`,
            fontSize: `${snippet.fontSize}rem`,
          }}
        >
          {snippet.text}
        </div>
      ))}

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span>✨ Belajar React Sekarang</span>
          </div>
          <h1 className="hero-title">
            Kuasai React dengan
            <span className="gradient-text"> Cara Modern</span>
          </h1>
          <p className="hero-description">
            Platform pembelajaran React terbaik untuk programmer pemula. Bangun
            aplikasi responsif dengan fitur lengkap dan desain professional.
            Mulai perjalananmu menjadi React Developer handal!
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={scrollToContact}>
              Mulai Belajar
            </button>
            <button
              className="btn btn-outline"
              onClick={() => window.open("https://react.dev", "_blank")}
            >
              Dokumentasi
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <h3>500+</h3>
              <p>Siswa Aktif</p>
            </div>
            <div className="stat">
              <h3>50+</h3>
              <p>Project</p>
            </div>
            <div className="stat">
              <h3>24/7</h3>
              <p>Support</p>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="code-card">
            <div className="code-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <div className="code-content">
              <pre>
                <code>{`function App() {
  return (
    <div className="app">
      <h1>Hello React!</h1>
      <p>Belajar jadi mudah ✨</p>
    </div>
  )
}`}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
