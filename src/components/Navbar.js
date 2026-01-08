import React from "react";
import "./Navbar.css";
import logoImg from "../assets/logo.png";
import { FaInstagram } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

export default function Navbar() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => scrollToSection("home")}>
        <img src={logoImg} alt="Patas pelo Brasil" />
      </div>

      <ul className="menu">
        <li onClick={() => scrollToSection("home")}>Sobre</li>
        <li onClick={() => scrollToSection("destinos")}>Destinos</li>
        <li onClick={() => scrollToSection("experiencias")}>Experiências</li>
        <li onClick={() => scrollToSection("noticias")}>Notícias</li>
      </ul>

      <div className="social">
        <a
          href="https://instagram.com/seuinstagram"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>

        <a href="mailto:contato@pataspelobrasil.com" aria-label="E-mail">
          <MdOutlineEmail />
        </a>
      </div>
    </nav>
  );
}
