"use client";

import ButtonL from "@/components/ui/ButtonL";
import { IconPlay, IconTranslate } from "@/components/icons";

const menuCards = [
  { id: 1, title: "Дегустационный сет бургеров", price: "24.90", tag: "Хит", color: "#1054e5" },
  { id: 2, title: "Паста Болоньезе", price: "18.50", tag: "Новинка", color: "#e521ff" },
  { id: 3, title: "Кофе Капучино (двойной)", price: "6.90", tag: "", color: "#1054e5" },
  { id: 4, title: "Кальян Premium", price: "45.00", tag: "Топ", color: "#ffb700" },
  { id: 5, title: "Суши Филадельфия (8шт.)", price: "32.00", tag: "", color: "#e521ff" },
];

function MenuCard({
  title,
  price,
  tag,
  color,
  style,
}: {
  title: string;
  price: string;
  tag: string;
  color: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        position: "absolute",
        borderRadius: 20,
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        backdropFilter: "blur(12px)",
        padding: "16px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        ...style,
      }}
    >
      {tag && (
        <span
          style={{
            display: "inline-block",
            background: color,
            borderRadius: 20,
            padding: "2px 10px",
            fontSize: 12,
            fontWeight: 600,
            color: "#fff",
            alignSelf: "flex-start",
          }}
        >
          {tag}
        </span>
      )}
      <div style={{ fontSize: 16, fontWeight: 600, color: "#fff", lineHeight: "22px", maxWidth: 200 }}>
        {title}
      </div>
      <div style={{ fontSize: 20, fontWeight: 600, color: "#fff" }}>{price} BYN</div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      id="home"
      style={{
        width: "100%",
        minHeight: 740,
        paddingTop: 100,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glows */}
      <div
        style={{
          position: "absolute",
          top: -100,
          right: -200,
          width: 800,
          height: 800,
          background: "radial-gradient(ellipse at center, rgba(16,84,229,0.25) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 100,
          right: 100,
          width: 500,
          height: 500,
          background: "radial-gradient(ellipse at center, rgba(229,33,255,0.15) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-1200" style={{ paddingTop: 160, paddingBottom: 80 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 80 }}>
          {/* Left: text content */}
          <div style={{ width: 480, flexShrink: 0 }}>
            {/* AI translator card */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 16,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 20,
                padding: "16px 20px",
                marginBottom: 32,
              }}
            >
              <div className="icon-box" style={{ width: 56, height: 56, borderRadius: 16 }}>
                <IconTranslate size={28} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "#fff", lineHeight: "22px" }}>
                  Встроенный
                  <br />
                  AI-переводчик
                </div>
              </div>
            </div>

            {/* H1 */}
            <h1
              className="h1"
              style={{
                color: "#ffffff",
                margin: 0,
                marginBottom: 48,
              }}
            >
              Онлайн сервис для создания QR-меню и автоматизации заказов к столу
            </h1>

            {/* CTA Button */}
            <div style={{ marginTop: 48 }}>
              <ButtonL label="Попробовать бесплатно" href="#contact" />
            </div>
          </div>

          {/* Right: visual / card slider */}
          <div
            style={{
              width: 640,
              height: 520,
              position: "relative",
              flexShrink: 0,
            }}
          >
            {/* Background shape */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                borderRadius: 32,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            />

            {/* Menu cards stacked */}
            <MenuCard
              title="Дегустационный сет бургеров"
              price="24.90"
              tag="Хит"
              color="#1054e5"
              style={{ top: 60, left: "50%", transform: "translateX(-50%)", width: 280, zIndex: 5 }}
            />
            <MenuCard
              title="Паста Болоньезе"
              price="18.50"
              tag="Новинка"
              color="#e521ff"
              style={{ top: 200, left: 40, width: 240, zIndex: 4, transform: "rotate(-3deg)" }}
            />
            <MenuCard
              title="Кофе Капучино (двойной)"
              price="6.90"
              tag=""
              color="#1054e5"
              style={{ top: 200, right: 40, width: 240, zIndex: 4, transform: "rotate(3deg)" }}
            />
            <MenuCard
              title="Кальян Premium"
              price="45.00"
              tag="Топ"
              color="#ffb700"
              style={{ top: 340, left: 20, width: 220, zIndex: 3, transform: "rotate(-5deg)", opacity: 0.7 }}
            />
            <MenuCard
              title="Суши Филадельфия (8шт.)"
              price="32.00"
              tag=""
              color="#e521ff"
              style={{ top: 340, right: 20, width: 220, zIndex: 3, transform: "rotate(5deg)", opacity: 0.7 }}
            />

            {/* Slider dots */}
            <div
              style={{
                position: "absolute",
                bottom: 24,
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                gap: 8,
              }}
            >
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  style={{
                    width: i === 0 ? 24 : 8,
                    height: 8,
                    borderRadius: 4,
                    background: i === 0 ? "#1054e5" : "rgba(255,255,255,0.3)",
                  }}
                />
              ))}
            </div>

            {/* Play video button */}
            <div
              style={{
                position: "absolute",
                bottom: -40,
                left: "50%",
                transform: "translateX(-50%)",
              }}
            >
              <button
                style={{
                  width: 160,
                  height: 160,
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.15)",
                  background: "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <IconPlay size={28} color="#fff" />
                </div>
                {/* Circular text */}
                <svg
                  style={{ position: "absolute", top: 0, left: 0 }}
                  width="160"
                  height="160"
                  viewBox="0 0 160 160"
                >
                  <path
                    id="circle-text"
                    d="M 80,80 m -60,0 a 60,60 0 1,1 120,0 a 60,60 0 1,1 -120,0"
                    fill="none"
                  />
                  <text
                    style={{ fontSize: 13, fontWeight: 500, fill: "rgba(255,255,255,0.7)", fontFamily: "Montserrat, sans-serif" }}
                  >
                    <textPath href="#circle-text" startOffset="0%">
                      Видео Презентация • Видео Презентация •
                    </textPath>
                  </text>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
