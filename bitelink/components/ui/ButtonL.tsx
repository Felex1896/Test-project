"use client";

import { IconArrowRight } from "@/components/icons";

interface ButtonLProps {
  label: string;
  onClick?: () => void;
  href?: string;
  className?: string;
}

export default function ButtonL({ label, onClick, href, className = "" }: ButtonLProps) {
  const content = (
    <>
      <span className="btn-l-label">{label}</span>
      <div className="btn-l-accent">
        <IconArrowRight size={20} color="#fff" />
      </div>
    </>
  );

  if (href) {
    return (
      <a href={href} className={`btn-l ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`btn-l ${className}`}>
      {content}
    </button>
  );
}
