import React, { useState } from "react";
import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
  FiCheckCircle,
} from "react-icons/fi";
import "../styles/contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Nama harus diisi";
    if (!formData.email.trim()) {
      newErrors.email = "Email harus diisi";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email tidak valid";
    }
    if (!formData.message.trim()) newErrors.message = "Pesan harus diisi";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      // Simulate API call
      console.log("Form submitted:", formData);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });``
      setTimeout(() => setIsSubmitted(false), 3000);``
    } else {
      setErrors(newErrors);
    }
  };

  const contactInfo = [
    {
      icon: <FiMail />,
      title: "Email",
      value: "hello@reactlearn.com",
      link: "mailto:hello@reactlearn.com",
    },
    {
      icon: <FiPhone />,
      title: "Telepon",
      value: "+64 812 3456 7890",
      link: "tel:+6281234567890",
    },
    {
      icon: <FiMapPin />,
      title: "Alamat",
      value: "Banyumas, Indonesia",
      link: "#",
    },
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-header">
          <span className="section-badge">Hubungi Kami</span>
          <h2 className="section-title">Siap Memulai Perjalananmu?</h2>
          <p className="section-subtitle">
            Ada pertanyaan? Tim kami siap membantu Anda 24/7
          </p>
        </div>

        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>Informasi Kontak</h3>
            <p>Jangan ragu untuk menghubungi kami melalui media di bawah ini</p>
            <div className="info-list">
              {contactInfo.map((info, index) => (
                <a key={index} href={info.link} className="info-item">
                  <div className="info-icon">{info.icon}</div>
                  <div>
                    <h4>{info.title}</h4>
                    <p>{info.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            {isSubmitted && (
              <div className="success-message">
                <FiCheckCircle />
                <span>
                  Pesan berhasil dikirim! Kami akan segera menghubungi Anda.
                </span>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name">Nama Lengkap</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? "error" : ""}
                placeholder="Masukkan nama Anda"
              />
              {errors.name && (
                <span className="error-message">{errors.name}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? "error" : ""}
                placeholder="contoh@email.com"
              />
              {errors.email && (
                <span className="error-message">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="message">Pesan</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={errors.message ? "error" : ""}
                rows="5"
                placeholder="Tulis pesan Anda di sini..."
              ></textarea>
              {errors.message && (
                <span className="error-message">{errors.message}</span>
              )}
            </div>

            <button type="submit" className="btn btn-primary submit-btn">
              <FiSend /> Kirim Pesan
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
