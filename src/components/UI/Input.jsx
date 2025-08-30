import React from "react";

export default function Input({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  ...props
}) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-lg border border-gray-300 dark:border-gray-600 
                   bg-white dark:bg-gray-800 
                   px-3 py-2 text-gray-900 dark:text-gray-100
                   placeholder-gray-400 dark:placeholder-gray-500
                   focus:outline-none focus:ring-2 focus:ring-indigo-500 
                   transition
                   shadow-[0_-4px_12px_rgba(100,100,100,0.25),0_4px_8px_rgba(100,100,100,0.15)]
                   dark:shadow-[0_-4px_15px_rgba(59,130,246,0.4),0_4px_10px_rgba(59,130,246,0.2)]"
        {...props}
      />
    </div>
  );
}
