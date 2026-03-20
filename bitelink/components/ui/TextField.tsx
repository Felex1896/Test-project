"use client";

import { useState } from "react";
import { IconMessage } from "@/components/icons";

interface TextFieldProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export default function TextField({ placeholder = "Ваш Email или телефон", value, onChange, className = "" }: TextFieldProps) {
  const [internal, setInternal] = useState("");
  const controlled = value !== undefined;
  const currentValue = controlled ? value : internal;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!controlled) setInternal(e.target.value);
    onChange?.(e.target.value);
  };

  return (
    <div className={`text-field ${className}`}>
      <IconMessage size={24} color="#fff" opacity={0.3} />
      <input
        type="text"
        placeholder={placeholder}
        value={currentValue}
        onChange={handleChange}
      />
    </div>
  );
}
