import React from "react";
import { FiUsers, FiAward, FiCode, FiHeart } from "react-icons/fi";
import "../styles/about.css";

const About = () => {
  const features = [
    {
      icon: <FiCode />,
      title: "Kurikulum Modern",
      desc: "Materi selalu update dengan teknologi terbaru",
    },
    {
      icon: <FiUsers />,
      title: "Komunitas Aktif",
      desc: "Bergabung dengan 500+ developer lainnya",
    },
    {
      icon: <FiAward />,
      title: "Sertifikat Resmi",
      desc: "Dapatkan sertifikat setelah menyelesaikan kursus",
    },
    {
      icon: <FiHeart />,
      title: "Dukungan Penuh",
      desc: "Tim mentor siap membantu 24/7",
    },
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-header">
          <span className="section-badge">Tentang Kami</span>
          <h2 className="section-title">Kenapa Harus Belajar React?</h2>
          <p className="section-subtitle">
            React adalah library JavaScript paling populer yang digunakan oleh
            perusahaan-perusahaan terkemuka dunia
          </p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>React untuk Pemula</h3>
            <p>
              React memungkinkan Anda membangun antarmuka pengguna yang
              interaktif dan responsif dengan mudah. Dengan konsep komponen,
              Anda dapat membuat kode yang reusable dan mudah dikelola.
            </p>
            <p>
              Di program ini, Anda akan belajar dari dasar hingga mahir dengan
              pendekatan hands-on melalui project-project nyata yang siap
              dipakai di industri.
            </p>
            <div className="about-stats">
              <div>
                <h4>95%</h4>
                <p>Tingkat Kepuasan</p>
              </div>
              <div>
                <h4>100+</h4>
                <p>Video Tutorial</p>
              </div>
              <div>
                <h4>30+</h4>
                <p>Jam Materi</p>
              </div>
            </div>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h4>{feature.title}</h4>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
