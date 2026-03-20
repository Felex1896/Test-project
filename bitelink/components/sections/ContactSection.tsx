"use client";

import { useState } from "react";
import ButtonL from "@/components/ui/ButtonL";
import TextField from "@/components/ui/TextField";
import { IconTelegram, IconWhatsApp, IconViber } from "@/components/icons";

export default function ContactSection() {
  const [value, setValue] = useState("");

  return (
    <section
      id="contact"
      style={{
        width: "100%",
        minHeight: 800,
        position: "relative",
        overflow: "hidden",
        paddingTop: 120,
        paddingBottom: 120,
      }}
    >
      {/* Background shape - cutout corners */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(255,255,255,0.02)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      />

      {/* Decorative glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 1000,
          height: 800,
          background:
            "radial-gradient(ellipse at 40% 50%, rgba(16,84,229,0.2) 0%, transparent 50%), radial-gradient(ellipse at 70% 50%, rgba(229,33,255,0.15) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />

      {/* Decorative circles */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: 80,
          transform: "translateY(-50%)",
          width: 520,
          height: 520,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.06)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: 160,
          transform: "translateY(-50%)",
          width: 360,
          height: 360,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.04)",
          pointerEvents: "none",
        }}
      />

      <div className="container-1200" style={{ position: "relative" }}>
        {/* Heading */}
        <div style={{ maxWidth: 700, marginBottom: 48 }}>
          <h2
            className="h1"
            style={{ color: "#ffffff", margin: 0, marginBottom: 16 }}
          >
            Узнайте как Bitelink поможет оптимизировать работу Вашего заведения
          </h2>
          <p className="subtitle-1" style={{ color: "rgba(255,255,255,0.7)", margin: 0 }}>
            Или как сделать первые шаги в системе
          </p>
        </div>

        {/* Form */}
        <div style={{ marginBottom: 32 }}>
          <TextField
            placeholder="Ваш Email или телефон"
            value={value}
            onChange={setValue}
          />
        </div>

        {/* Button group */}
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <ButtonL label="Оставить заявку" href="#" />

          <span
            className="subtitle-2-regular"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            или
          </span>

          {/* Messenger buttons */}
          <div style={{ display: "flex", gap: 12 }}>
            <a
              href="#"
              style={{
                width: 56,
                height: 56,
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
              <IconTelegram size={24} />
            </a>
            <a
              href="#"
              style={{
                width: 56,
                height: 56,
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
              <IconWhatsApp size={24} />
            </a>
            <a
              href="#"
              style={{
                width: 56,
                height: 56,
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
              <IconViber size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
