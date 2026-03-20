"use client";

import { useState, useEffect } from "react";
import { IconLogin, IconFlag, IconDoubleSelector } from "@/components/icons";

const navItems = [
  { label: "Главная", href: "#home" },
  { label: "Функционал", href: "#benefits" },
  { label: "Тарифы", href: "#" },
  { label: "Поддержка", href: "#" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: 100,
        background: scrolled
          ? "rgba(17,10,46,0.85)"
          : "linear-gradient(180deg, #110a2e 0%, rgba(17,10,46,0.01) 100%)",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
        transition: "background 0.3s, backdrop-filter 0.3s",
      }}
    >
      <div
        className="container-1200"
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo area */}
        <div style={{ width: 280, display: "flex", alignItems: "center" }}>
          <a href="#home" style={{ textDecoration: "none" }}>
            <span
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 700,
                fontSize: 28,
                color: "#ffffff",
                letterSpacing: "-0.5px",
              }}
            >
              Bite<span style={{ color: "#1054e5" }}>link</span>
            </span>
          </a>
        </div>

        {/* Nav area */}
        <nav
          style={{
            width: 640,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="btn-nav">
              {item.label}
            </a>
          ))}
        </nav>

        {/* Button area */}
        <div
          style={{
            width: 280,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: 16,
          }}
        >
          {/* Language Select */}
          <button className="lang-select">
            <IconFlag size={24} />
            <span className="label-m-bold">RU</span>
            <IconDoubleSelector size={16} color="#fff" />
          </button>

          {/* Login Button */}
          <button className="btn-login">
            <span>Войти</span>
            <div className="btn-login-accent">
              <IconLogin size={20} color="#fff" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
