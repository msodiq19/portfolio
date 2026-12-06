"use client";

import { useState } from "react";

const EMPTY_FORM = { name: "", email: "", message: "" };

/*
  Only the form is a client island. The heading, contact details and direct
  links around it are server-rendered and cost nothing to hydrate.
*/
export function ContactForm() {
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [formSent, setFormSent] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Portfolio Contact from ${formState.name}`;
    const body = `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`;
    window.location.href = `mailto:muhammedsodiq2018@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
  };

  return (
    <form className="contact-form" onSubmit={handleFormSubmit}>
      <div className="form-group">
        <label className="form-label" htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          className="form-input"
          placeholder="Your name"
          required
          value={formState.name}
          onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
        />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          className="form-input"
          placeholder="your@email.com"
          required
          value={formState.email}
          onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
        />
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="message">Message</label>
        <textarea
          id="message"
          className="form-textarea"
          placeholder="Tell me about the role or project..."
          required
          value={formState.message}
          onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
        />
      </div>
      <button type="submit" className="btn btn-primary" style={{ justifyContent: "center", width: "100%", padding: "14px" }}>
        {formSent ? "✓ Opening email client..." : "Send Message →"}
      </button>
    </form>
  );
}
