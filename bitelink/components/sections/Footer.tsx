"use client";

import { IconTelegram, IconWhatsApp, IconViber } from "@/components/icons";

const footerLinks = {
  product: {
    title: "Продукт",
    links: ["QR-меню", "Автозаказы", "AI-переводчик", "Аналитика"],
  },
  company: {
    title: "Компания",
    links: ["О нас", "Блог", "Карьера"],
  },
  support: {
    title: "Поддержка",
    links: ["Документация", "FAQ", "Контакты"],
  },
};

export default function Footer() {
  return (
    <footer
      style={{
        width: "100%",
        height: 240,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(16,84,229,0.2) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(229,33,255,0.12) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "rgba(255,255,255,0.1)",
        }}
      />

      <div
        className="container-1200"
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo + copyright */}
          <div style={{ width: 250 }}>
            <div
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 700,
                fontSize: 24,
                color: "#ffffff",
                marginBottom: 12,
              }}
            >
              Bite<span style={{ color: "#1054e5" }}>link</span>
            </div>
            <div className="regular-m" style={{ color: "rgba(255,255,255,0.5)" }}>
              Bitelink © 2024 – 2025
            </div>
          </div>

          {/* Nav links */}
          <div style={{ display: "flex", gap: 60 }}>
            {Object.values(footerLinks).map((section) => (
              <div key={section.title}>
                <div
                  className="label-m-bold"
                  style={{ color: "rgba(255,255,255,0.5)", marginBottom: 12 }}
                >
                  {section.title}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {section.links.map((link) => (
                    <a
                      key={link}
                      href="#"
                      className="regular-m"
                      style={{
                        color: "rgba(255,255,255,0.7)",
                        textDecoration: "none",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLElement).style.color = "#ffffff")
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.7)")
                      }
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div style={{ width: 309, display: "flex", justifyContent: "flex-end", gap: 12 }}>
            {[
              { icon: <IconTelegram size={20} />, href: "#" },
              { icon: <IconWhatsApp size={20} />, href: "#" },
              { icon: <IconViber size={20} />, href: "#" },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.15)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)")
                }
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
