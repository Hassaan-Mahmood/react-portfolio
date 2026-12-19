import { useState } from "react";

export default function Contact({ email, socials }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="section">
      <h2>Contact Me</h2>
      <p>
        Email: <a href={"mailto:" + email}>{email}</a>
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          required
        ></textarea>
        <button className="btn" type="submit">
          Send Message
        </button>
        {sent && <p className="sent-msg">Thanks {form.name}, your message is received!</p>}
      </form>

      <div className="socials">
        {socials.map((social) => (
          <a key={social.id} href={social.href} target="_blank" rel="noreferrer">
            {social.label}
          </a>
        ))}
      </div>
    </section>
  );
}
