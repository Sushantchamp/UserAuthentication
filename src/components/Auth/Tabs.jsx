import React from "react";

export default function Tabs({ activeTab, setActiveTab }) {
  return (
    <div className="relative flex mb-6 bg-gray-200 dark:bg-gray-800 rounded-lg p-1">
      <span
        className={`absolute top-1 bottom-1 w-1/2 bg-blue-600 rounded-md shadow-md transition-transform duration-300 ease-in-out ${activeTab === "signup" ? "translate-x-full" : "translate-x-0"
          }`}
      />

      <button
        onClick={() => setActiveTab("login")}
        className={`relative flex-1 py-2 text-center font-medium z-10 transition-colors ${activeTab === "login"
            ? "text-white"
            : "text-gray-700 dark:text-gray-300"
          }`}
      >
        Log In
      </button>

      <button
        onClick={() => setActiveTab("signup")}
        className={`relative flex-1 py-2 text-center font-medium z-10 transition-colors ${activeTab === "signup"
            ? "text-white"
            : "text-gray-700 dark:text-gray-300"
          }`}
      >
        Sign Up
      </button>
    </div>
  );
}
