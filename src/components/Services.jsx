import React from "react";
import {
  FiCode,
  FiLayout,
  FiZap,
  FiShield,
  FiGlobe,
  FiTrendingUp,
} from "react-icons/fi";
import "../styles/services.css";

const Services = () => {
  const services = [
    {
      icon: <FiCode />,
      title: "React Fundamentals",
      description:
        "Pelajari dasar-dasar React termasuk JSX, components, props, dan state management.",
      color: "#3b82f6",
    },
    {
      icon: <FiLayout />,
      title: "Responsive Design",
      description:
        "Bangun aplikasi yang responsif di semua perangkat dengan teknik CSS modern.",
      color: "#8b5cf6",
    },
    {
      icon: <FiZap />,
      title: "Performance Optimization",
      description:
        "Optimalkan performa aplikasi React dengan memoization dan lazy loading.",
      color: "#10b981",
    },
    {
      icon: <FiShield />,
      title: "Best Practices",
      description:
        "Terapkan best practices dan pola arsitektur yang digunakan di industri.",
      color: "#f59e0b",
    },
    {
      icon: <FiGlobe />,
      title: "API Integration",
      description:
        "Integrasikan REST API dan handling data asinkron dengan useEffect.",
      color: "#ef4444",
    },
    {
      icon: <FiTrendingUp />,
      title: "Career Preparation",
      description:
        "Persiapan wawancara kerja dan portfolio project yang menarik.",
      color: "#06b6d4",
    },
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services-header">
          <span className="section-badge">Layanan & Materi</span>
          <h2 className="section-title">Apa yang Akan Kamu Pelajari?</h2>
          <p className="section-subtitle">
            Kurikulum komprehensif yang dirancang untuk membawa kamu dari pemula
            menjadi React Developer professional
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon" style={{ color: service.color }}>
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-hover-effect"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
