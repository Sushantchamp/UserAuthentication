import { useState } from "react";
import Tabs from "./Tabs.jsx";
import LoginForm from "./LoginForm.jsx";
import SignupForm from "./SignupForm.jsx";
import SocialLogins from "./SocialLogins.jsx";

export default function AuthForm() {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
      {/* Login / Signup Tabs */}
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Forms */}
      <div className="mt-6 transition-all duration-500">
        {activeTab === "login" ? <LoginForm /> : <SignupForm />}
      </div>

      {/* Divider Line */}
      <div className="flex items-center my-6">
        <div className="flex-grow h-px bg-gray-300 dark:bg-gray-700"></div>
        <span className="px-2 text-sm text-gray-500 dark:text-gray-400">OR</span>
        <div className="flex-grow h-px bg-gray-300 dark:bg-gray-700"></div>
      </div>

      {/* Social Logins */}
      <SocialLogins />
    </div>
  );
}
