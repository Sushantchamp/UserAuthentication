import React from "react";

export default function Button({
  children,
  type = "button",
  onClick,
  variant = "primary",
  className = "",
  ...props
}) {
  const baseClasses =
    "w-full rounded-lg px-4 py-2 font-medium focus:outline-none focus:ring-2 transition";

  const variants = {
    primary:
      "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500",
    secondary:
      "bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
