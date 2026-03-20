"use client";

import Chip from "@/components/ui/Chip";
import ButtonS from "@/components/ui/ButtonS";
import {
  IconRestaurant,
  IconCafe,
  IconBar,
  IconCoffee,
  IconClub,
  IconChainRestaurant,
  IconArrowDown,
} from "@/components/icons";

const chips = [
  { label: "Рестораны", icon: <IconRestaurant size={24} color="#fff" opacity={0.6} /> },
  { label: "Кафе и бистро", icon: <IconCafe size={24} color="#fff" opacity={0.6} /> },
  { label: "Бары", icon: <IconBar size={24} color="#fff" opacity={0.6} /> },
  { label: "Клубы", icon: <IconClub size={24} color="#fff" opacity={0.6} /> },
  { label: "Кофейни", icon: <IconCoffee size={24} color="#fff" opacity={0.6} /> },
  { label: "Сети заведений", icon: <IconChainRestaurant size={24} color="#fff" opacity={0.6} /> },
];

const clientLogos = [
  "Under Bar", "Kiberclub", "Nimbus", "La Maison",
  "Sushi Bar", "Craft Beer", "Pizza House", "Cafe Noir",
  "The Grill", "Sky Lounge", "Burger Lab", "Tea House",
];

export default function ClientsSection() {
  return (
    <section
      id="clients"
      style={{
        width: "100%",
        paddingTop: 120,
        paddingBottom: 120,
      }}
    >
      <div className="container-1200">
        <div className="section-row" style={{ alignItems: "flex-start" }}>
          {/* Left: client cards grid */}
          <div style={{ width: 640, flexShrink: 0 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 200px)",
                gap: 20,
                marginBottom: 32,
              }}
            >
              {clientLogos.slice(0, 9).map((name, i) => (
                <div key={i} className="client-card">
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.4)",
                      textAlign: "center",
                      padding: "0 12px",
                    }}
                  >
                    {name}
                  </span>
                </div>
              ))}
            </div>

            {/* Show more button */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <ButtonS
                label="Показать больше"
                iconRight={<IconArrowDown size={20} color="#fff" />}
              />
            </div>
          </div>

          {/* Right: text + chips */}
          <div style={{ width: 480, flexShrink: 0 }}>
            <h2 className="h2" style={{ color: "#ffffff", margin: 0, marginBottom: 40 }}>
              Bitelink используют заведения по всей Беларуси
            </h2>

            {/* Chips */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
                marginTop: 40,
              }}
            >
              {chips.map((chip) => (
                <Chip key={chip.label} label={chip.label} icon={chip.icon} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
