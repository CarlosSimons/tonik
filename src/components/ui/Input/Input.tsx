import type { InputProps } from "./Input.types";
import { inputStyle } from "./Input.styles";

export function Input({
  label,
  error,
  ...props
}: InputProps) {

  return (
    <div className="flex flex-col gap-2">

      {label && (
        <label className="font-medium">
          {label}
        </label>
      )}

      <input
        className={inputStyle}
        {...props}
      />

      {error && (
        <span className="text-sm text-red-500">
          {error}
        </span>
      )}

    </div>
  );
}