import React from "react";
import {
  FiGithub,
  FiTwitter,
  FiLinkedin,
  FiYoutube,
  FiHeart,
} from "react-icons/fi";
import "../../styles/footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <FiGithub />, url: "https://github.com", label: "GitHub" },
    { icon: <FiTwitter />, url: "https://twitter.com", label: "Twitter" },
    { icon: <FiLinkedin />, url: "https://linkedin.com", label: "LinkedIn" },
    { icon: <FiYoutube />, url: "https://youtube.com", label: "YouTube" },
  ];

  const quickLinks = [
    { name: "Tentang", href: "#about" },
    { name: "Layanan", href: "#services" },
    { name: "Kontak", href: "#contact" },
    { name: "Privasi", href: "#" },
  ];

  const handleScroll = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">
              React<span>Learn</span>
            </h3>
            <p>
              Platform pembelajaran React terbaik untuk programmer pemula.
              Bangun karirmu sebagai React Developer bersama kami.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      if (link.href !== "#") handleScroll(link.href);
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>Newsletter</h4>
            <p>Dapatkan update terbaru tentang React</p>
            <form
              className="newsletter-form"
              onSubmit={(e) => e.preventDefault()}
            >
              <input type="email" placeholder="Email Anda" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} ReactLearn. All rights reserved.</p>
          <p className="made-with">
            Made with <FiHeart /> for beginner programmers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
