"use client";

import { InputHTMLAttributes, forwardRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Eye, EyeOff } from "lucide-react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, type, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);

    const inputType = type === "password" && showPassword ? "text" : type;

    return (
      <div className="w-full">
        <div className="relative">
          <input
            ref={ref}
            type={inputType}
            className={cn(
              "peer w-full px-4 py-3 pt-6 text-white bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg outline-none transition-all duration-200",
              "focus:border-purple-500 focus:bg-white/10",
              error && "border-red-500",
              className
            )}
            onFocus={() => setIsFocused(true)}
            onBlur={(e) => {
              setIsFocused(false);
              setHasValue(e.target.value !== "");
            }}
            onChange={(e) => setHasValue(e.target.value !== "")}
            {...props}
          />
          {label && (
            <label
              className={cn(
                "absolute left-4 transition-all duration-200 pointer-events-none text-gray-400",
                isFocused || hasValue
                  ? "top-1.5 text-xs text-purple-400"
                  : "top-3.5 text-base"
              )}
            >
              {label}
            </label>
          )}
          {type === "password" && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          )}
        </div>
        {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
