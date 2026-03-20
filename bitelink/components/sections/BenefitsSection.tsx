"use client";

import ButtonL from "@/components/ui/ButtonL";
import ButtonS from "@/components/ui/ButtonS";
import { IconArrowRight, IconCheck, IconQR, IconTranslate, IconStar } from "@/components/icons";

const benefits = [
  {
    id: 1,
    icon: <IconQR size={32} color="#fff" />,
    title: "QR-меню за 5 минут",
    description: "Создайте цифровое меню и разместите QR-код на столах. Гости сканируют и заказывают самостоятельно.",
    expandable: false,
  },
  {
    id: 2,
    icon: <IconTranslate size={32} color="#fff" />,
    title: "Встроенный AI-переводчик",
    description: "Автоматический перевод меню на любой язык. Ваши гости из других стран смогут легко сделать заказ.",
    expandable: false,
  },
  {
    id: 3,
    icon: <IconStar size={32} color="#ffb700" />,
    title: "Автоматизация заказов к столу",
    description: "Гость сканирует QR, выбирает блюда и отправляет заказ прямо на кухню. Официант получает уведомление. Скорость обслуживания растёт, ошибки исчезают.",
    expandable: true,
  },
  {
    id: 4,
    icon: <IconCheck size={32} color="#1054e5" />,
    title: "Простое управление меню",
    description: "Обновляйте цены, добавляйте позиции и меняйте фото в пару кликов из любого устройства.",
    expandable: false,
  },
  {
    id: 5,
    icon: <IconCheck size={32} color="#1054e5" />,
    title: "Аналитика и статистика",
    description: "Отслеживайте популярные блюда, время заказов и выручку в реальном времени.",
    expandable: false,
  },
  {
    id: 6,
    icon: <IconCheck size={32} color="#1054e5" />,
    title: "Адаптивный дизайн",
    description: "Меню отлично выглядит на любом смартфоне — iPhone, Android, планшет.",
    expandable: false,
  },
  {
    id: 7,
    icon: <IconCheck size={32} color="#1054e5" />,
    title: "Техподдержка 24/7",
    description: "Наша команда всегда на связи и поможет с любым вопросом.",
    expandable: false,
  },
];

export default function BenefitsSection() {
  return (
    <section
      id="benefits"
      style={{
        width: "100%",
        paddingTop: 120,
        paddingBottom: 120,
        position: "relative",
      }}
    >
      {/* Decorative glows */}
      <div
        style={{
          position: "absolute",
          top: 200,
          right: -200,
          width: 600,
          height: 600,
          background: "radial-gradient(ellipse at center, rgba(229,33,255,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: -200,
          width: 500,
          height: 500,
          background: "radial-gradient(ellipse at center, rgba(16,84,229,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-1200" style={{ position: "relative" }}>
        <div className="section-row" style={{ alignItems: "flex-start" }}>
          {/* Left: benefit cards */}
          <div style={{ width: 640, flexShrink: 0 }}>
            {benefits.map((b, i) => (
              <div
                key={b.id}
                style={{
                  display: "flex",
                  alignItems: b.expandable ? "flex-start" : "center",
                  gap: 16,
                  padding: "20px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.1)",
                  borderTop: i === 0 ? "1px solid rgba(255,255,255,0.1)" : "none",
                }}
              >
                {/* Icon box */}
                <div className="icon-box" style={{ flexShrink: 0 }}>
                  {b.icon}
                </div>

                {/* Text */}
                <div style={{ flex: 1 }}>
                  <div className="subtitle-2" style={{ color: "#fff", marginBottom: b.expandable ? 8 : 0 }}>
                    {b.title}
                  </div>
                  {b.expandable && (
                    <p className="regular-m" style={{ color: "rgba(255,255,255,0.7)", margin: 0 }}>
                      {b.description}
                    </p>
                  )}
                </div>

                {/* Arrow button (for non-expanded) */}
                {!b.expandable && (
                  <ButtonS
                    icon={<IconArrowRight size={20} color="#fff" />}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Right: heading + CTA */}
          <div style={{ width: 480, flexShrink: 0 }}>
            <h2 className="h2" style={{ color: "#ffffff", marginBottom: 48 }}>
              Почему стоит попробовать Bitelink
            </h2>

            <ButtonL label="Попробовать бесплатно" href="#contact" />
          </div>
        </div>
      </div>
    </section>
  );
}
