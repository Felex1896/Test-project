"use client";

import { ReactNode } from "react";
import { IconArrowDown } from "@/components/icons";

interface ChipProps {
  label: string;
  icon?: ReactNode;
  selected?: boolean;
  onClick?: () => void;
}

export default function Chip({ label, icon, selected = false, onClick }: ChipProps) {
  return (
    <button
      onClick={onClick}
      className={`chip ${selected ? "selected" : ""}`}
    >
      {icon && icon}
      <span className="label-m">{label}</span>
      <IconArrowDown size={24} color="#fff" />
    </button>
  );
}
