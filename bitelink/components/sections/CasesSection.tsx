"use client";

import { useState } from "react";
import ButtonS from "@/components/ui/ButtonS";
import { IconArrowRight } from "@/components/icons";

const cases = [
  {
    id: 1,
    venue: "Under Bar",
    title: "Under Bar: Bitelink наладил работу с иностранными гостями",
    text: "Отсутствовало простое и удобное меню на английском языке. Внедрение функции автоматического перевода Bitelink сделало онлайн-меню доступным для 90% гостей из разных стран, а адаптивный дизайн упростил и ускорил процесс заказа позиций.",
    stat: "90%",
    statLabel: "гостей из разных стран",
  },
  {
    id: 2,
    venue: "Kiberclub",
    title: "Kiberclub: переход от Tilda к цифровому меню Bitelink",
    text: "Столкнулись с ограничениями на Tilda: проблемы с мобильной версией, сложности с внесением изменений в цены и ассортимент. После перехода на Bitelink: удалось сократить потребность гостей в бумажном меню и помощи официантов с 30 до 0%.",
    stat: "0%",
    statLabel: "потребность в бумажном меню",
  },
  {
    id: 3,
    venue: "Nimbus",
    title: "Nimbus: Bitelink помог с потоком иностранных гостей в праздник",
    text: 'Во время "Славянского базара" в Витебске ресторан Nimbus столкнулся с большим спросом со стороны иностранных гостей. Автоматические переводы Bitelink позволили быстро закрыть вопрос языкового барьера и увеличить прибыль во время фестиваля.',
    stat: "+40%",
    statLabel: "прибыль во время фестиваля",
  },
];

export default function CasesSection() {
  const [active, setActive] = useState(0);
  const current = cases[active];

  return (
    <section
      id="cases"
      style={{
        width: "100%",
        paddingTop: 120,
        paddingBottom: 120,
        position: "relative",
        overflow: "hidden",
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
          background: "rgba(255,255,255,0.02)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      />

      <div className="container-1200" style={{ position: "relative" }}>
        <div className="section-row" style={{ alignItems: "flex-start" }}>
          {/* Left: text */}
          <div style={{ width: 480, flexShrink: 0 }}>
            <h2 className="h2" style={{ color: "#ffffff", marginBottom: 40 }}>
              Реальная польза для Вашего бизнеса
            </h2>

            {/* Case text roll */}
            <div style={{ minHeight: 240 }}>
              <div
                key={current.id}
                style={{ animation: "fadeIn 0.3s ease" }}
              >
                <div
                  className="subtitle-2"
                  style={{ color: "#ffffff", marginBottom: 16 }}
                >
                  {current.title}
                </div>
                <p
                  className="regular-l"
                  style={{ color: "rgba(255,255,255,0.7)", margin: 0 }}
                >
                  {current.text}
                </p>
              </div>
            </div>

            {/* Navigation buttons */}
            <div style={{ display: "flex", gap: 12, marginTop: 40 }}>
              <div style={{ transform: "rotate(180deg)" }}>
                <ButtonS
                  icon={<IconArrowRight size={20} color="#fff" />}
                  onClick={() => setActive((active + cases.length - 1) % cases.length)}
                />
              </div>
              <ButtonS
                label="Следующий кейс"
                iconRight={<IconArrowRight size={20} color="#fff" />}
                onClick={() => setActive((active + 1) % cases.length)}
              />
            </div>
          </div>

          {/* Right: visual */}
          <div
            style={{
              width: 640,
              height: 512,
              position: "relative",
              flexShrink: 0,
              borderRadius: 32,
              overflow: "hidden",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            {/* Glow */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: 400,
                height: 400,
                background: "radial-gradient(ellipse at center, rgba(16,84,229,0.3) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />

            {/* QR badge */}
            <div
              style={{
                position: "absolute",
                top: 40,
                left: 40,
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: 20,
                padding: "8px 16px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#1054e5",
                }}
              />
              <span className="label-s-bold" style={{ color: "#fff" }}>
                Пример меню
              </span>
            </div>

            {/* Venue card */}
            <div
              style={{
                position: "absolute",
                bottom: 40,
                left: 40,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 20,
                padding: "20px 24px",
                width: 200,
                height: 200,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  fontSize: 40,
                  fontWeight: 700,
                  color: "#1054e5",
                  lineHeight: 1,
                }}
              >
                {current.stat}
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.7)",
                  textAlign: "center",
                  lineHeight: "18px",
                }}
              >
                {current.statLabel}
              </div>
            </div>

            {/* Venue name */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                fontSize: 48,
                fontWeight: 700,
                color: "rgba(255,255,255,0.08)",
                whiteSpace: "nowrap",
                userSelect: "none",
              }}
            >
              {current.venue}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
