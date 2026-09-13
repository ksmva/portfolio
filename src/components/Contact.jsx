import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  User,
  Send,
} from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import StarField from "./StarField";
import "./Contact.css";

const TELEGRAM_BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;

export default function ContactSection() {
  const { t } = useLanguage();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    const text = `
👤 Ism: ${form.name}
📧 Email: ${form.email}
📞 Telefon: ${form.phone}
💬 Xabar: ${form.message}
`;

    try {
      const res = await fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text,
          }),
        }
      );

      const data = await res.json();

      if (data.ok) {
        setStatus("success");

        setForm({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-wrapper">
        <StarField count={45} />
        <div className="contact-container">
          <div>
            <p className="contact-title">{t.contact.eyebrow.toUpperCase()}</p>

            <h2 className="contact-heading">
              {t.contact.title1} {t.contact.title2} <span>{t.contact.title3}</span> {t.contact.title4}
            </h2>

            <div className="contact-info">
              <div className="contact-item">
                <MapPin className="contact-icon" />
                <span>{t.contact.location}</span>
              </div>

              <div className="contact-item">
                <Phone className="contact-icon" />
                <span>+998 90 037 44 46</span>
              </div>

              <div className="contact-item">
                <Mail className="contact-icon" />
                <span>muslimakasimova512@gmail.com</span>
              </div>
            </div>

            <div className="social-icons">
              <a
                href="https://github.com/ksmva"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub size={22} />
              </a>

              <a
                href="https://linkedin.com/in/muslima-kasimova-828980436"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin size={22} />
              </a>

              <a
                href="https://t.me/ksmmvam"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Send size={22} />
              </a>

              <a
                href="https://www.instagram.com/ksmmva7?igsh=cWI4NDVjcHg5cXls&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram size={22} />
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="input-grid">
              <div className="input-box">
                <User size={18} />
                <input
                  type="text"
                  name="name"
                  placeholder={t.contact.name}
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="input-box">
                <Mail size={18} />
                <input
                  type="email"
                  name="email"
                  placeholder={t.contact.email}
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="input-box">
              <Phone size={18} />

              <input
                type="text"
                name="phone"
                placeholder={t.contact.phone}
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="input-box">
              <textarea
                rows="5"
                name="message"
                placeholder={t.contact.message}
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <button className="send-btn" type="submit" disabled={status === "loading"}>
              {status === "loading" ? t.contact.sending : t.contact.send}
              <Send size={18} />
            </button>

            {status === "success" && (
              <p className="success">{t.contact.success}</p>
            )}

            {status === "error" && (
              <p className="error">{t.contact.error}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
