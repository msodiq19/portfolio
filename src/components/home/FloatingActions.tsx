"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Phone, Mail, X } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { WhatsApp } from "@/components/icons";

/*
  Scroll-to-top and the contact fan are the only page-wide floating controls,
  so they ship as one small client island instead of dragging the page with
  them.
*/
export function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <button
        className={`fab fab-left ${showScrollTop ? "fab-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>

      <div className="fab-contact-wrapper">
        <div className={`fab-contact-menu ${contactOpen ? "fab-contact-open" : ""}`}>
          <a
            href={`https://wa.me/${personalInfo.phone.replace(/[^\d]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fab-contact-item"
            title="WhatsApp"
          >
            <WhatsApp size={20} />
            <span>WhatsApp</span>
          </a>
          <a href={`tel:${personalInfo.phone}`} className="fab-contact-item" title="Call">
            <Phone size={20} />
            <span>Call</span>
          </a>
          <a href={`mailto:${personalInfo.email}`} className="fab-contact-item" title="Email">
            <Mail size={20} />
            <span>Email</span>
          </a>
        </div>
        <button
          className="fab fab-right fab-visible"
          onClick={() => setContactOpen((o) => !o)}
          aria-label="Contact me"
        >
          {contactOpen ? <X size={20} /> : <MessageCircle size={20} />}
        </button>
      </div>
    </>
  );
}
