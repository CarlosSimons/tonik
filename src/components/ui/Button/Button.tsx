import type { ButtonProps } from "./Button.types";


const variants = {
  primary:
    "bg-violet-600 text-white hover:bg-violet-700",

  secondary:
    "bg-amber-400 text-gray-900 hover:bg-amber-500",

  ghost:
    "bg-transparent text-violet-600 hover:bg-violet-100",
};

const sizes = {
  sm: "px-3 py-2 text-sm",

  md: "px-5 py-3 text-base",

  lg: "px-7 py-4 text-lg",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        rounded-xl
        font-semibold
        transition-colors
        duration-200
        cursor-pointer
        disabled:opacity-50
        disabled:cursor-not-allowed

        ${variants[variant]}
        ${sizes[size]}

        ${fullWidth ? "w-full" : ""}

        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? "Carregando..." : children}
    </button>
  );
}