import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: "principal" | "secondaire";
  children: ReactNode;
};

export function Bouton({ variante = "principal", className = "", children, ...props }: Props) {
  const classes =
    variante === "principal"
      ? "bg-agricole text-white hover:bg-[#17652f]"
      : "border border-agricole text-agricole bg-white hover:bg-sable";

  return (
    <button className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 font-semibold transition ${classes} ${className}`} {...props}>
      {children}
    </button>
  );
}

