import type { CardProps } from "./Card.types";

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`
        rounded-2xl
        bg-white
        shadow-md
        p-6
        ${className}
      `}
    >
      {children}
    </div>
  );
}