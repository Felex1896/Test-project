"use client";

import { ReactNode } from "react";

interface ButtonSProps {
  label?: string;
  icon?: ReactNode;
  iconRight?: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
}

export default function ButtonS({ label, icon, iconRight, onClick, href, className = "" }: ButtonSProps) {
  const content = (
    <>
      {icon && icon}
      {label && <span className="label-m-bold">{label}</span>}
      {iconRight && iconRight}
    </>
  );

  if (href) {
    return (
      <a href={href} className={`btn-s ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`btn-s ${className}`}>
      {content}
    </button>
  );
}
