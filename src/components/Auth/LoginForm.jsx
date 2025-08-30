import { useState } from "react";
import OTPInput from "./OTPInput.jsx";
import Input from "../UI/Input.jsx";

function LoginForm() {
  const [activeTab, setActiveTab] = useState("password");
  const [otp, setOtp] = useState("");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Login Successful!");
  };


  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        type="text"
        placeholder="Email Address"
        value={emailOrPhone}
        onChange={(e) => setEmailOrPhone(e.target.value)}
        required
      />

      {/* Password / OTP Tabs */}
      <div className="flex border rounded overflow-hidden w-full max-w-xs dark:border-gray-700">
        <button
          type="button"
          onClick={() => setActiveTab("password")}
          className={`flex-1 text-center py-2 font-medium ${activeTab === "password" ? "bg-gray-400 dark:bg-gray-700" : "bg-gray-200 dark:bg-gray-800"
            }`}
        >
          Password
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("otp")}
          className={`flex-1 text-center py-2 font-medium ${activeTab === "otp" ? "bg-gray-400 dark:bg-gray-700" : "bg-gray-200 dark:bg-gray-800"
            }`}
        >
          OTP
        </button>
      </div>

      {/* Input */}

      {activeTab === "otp" ? (
        <div className="flex items-center justify-between">
          <OTPInput length={4} value={otp} onChange={setOtp} />
          <button
            type="button"
            className="text-sm text-blue-600 underline ml-2"
          >
            Resend OTP
          </button>
        </div>
      ) : (
        <div className="relative">
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-2 text-sm text-blue-600 hover:underline"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      )}

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        {activeTab === "otp" ? "Verify OTP" : "Login"}
      </button>

      {activeTab === "password" && (
        <div className="flex justify-center">
          <button
            type="button"
            className="text-sm text-blue-600 underline"
          >
            Forgot Password?
          </button>
        </div>
      )}
    </form>
  );
}

export default LoginForm;
