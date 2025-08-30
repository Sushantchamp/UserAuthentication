import { useState } from "react";
import OTPInput from "./OTPInput.jsx";
import Input from "../UI/Input.jsx";
import ReCAPTCHA from "react-google-recaptcha";

function SignupForm() {
  const [activeTab, setActiveTab] = useState("password");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [recaptchaValue, setRecaptchaValue] = useState(null);

  const getPasswordStrength = (pass) => {
    if (!pass) return "";
    if (pass.length < 4) return "weak";
    if (pass.length < 6) return "medium";
    return "strong";
  };

  const onChangeRecaptcha = (value) => {
    setRecaptchaValue(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!termsAccepted) {
      alert("🔒 You must accept Terms & Conditions to continue.");
      return;
    }
    if (!recaptchaValue) {
      alert("⚠️ Please verify that you are not a robot.");
      return;
    }
    alert("✅ SignUp Successful!");
  };

  const passwordStrength = getPasswordStrength(password);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <Input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      {/* Password / OTP Tabs */}
      <div className="flex border rounded overflow-hidden w-full max-w-xs dark:border-gray-700">
        <button
          type="button"
          onClick={() => setActiveTab("password")}
          className={`flex-1 text-center py-2 font-medium ${activeTab === "password"
            ? "bg-gray-400 dark:bg-gray-700"
            : "bg-gray-200 dark:bg-gray-800"
            }`}
        >
          Password
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("otp")}
          className={`flex-1 text-center py-2 font-medium ${activeTab === "otp"
            ? "bg-gray-400 dark:bg-gray-700"
            : "bg-gray-200 dark:bg-gray-800"
            }`}
        >
          OTP
        </button>
      </div>

      {activeTab === "otp" ? (
        <div className="flex items-center justify-between">
          <OTPInput length={4} value={otp} onChange={setOtp} />
          <button
            type="button"
            className="text-sm text-blue-600 underline ml-2"
          >
            Get OTP?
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

          {password && (
            <p
              className={`text-sm mt-1 ${passwordStrength === "weak"
                ? "text-red-500"
                : passwordStrength === "medium"
                  ? "text-yellow-500"
                  : "text-green-500"
                }`}
            >
              {passwordStrength === "weak"
                ? "Weak"
                : passwordStrength === "medium"
                  ? "Medium"
                  : "Strong"}
            </p>
          )}
        </div>
      )}

      <div className="flex items-center gap-2">
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={newsletter}
            onChange={() => setNewsletter(!newsletter)}
            className="cursor-pointer"
          />
          Join Our Mailing List.
        </label>
      </div>

      <ReCAPTCHA sitekey="6Ld4ZbgrAAAAAP6Db67zXex5t1pl9HwydO0gh8B_"
        onChange={onChangeRecaptcha}
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        {activeTab === "otp" ? "Register with OTP" : "Register"}
      </button>

      <div className="flex items-center gap-2">
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={() => setTermsAccepted(!termsAccepted)}
            className="cursor-pointer"
          />
          I agree to the{" "}
          <a
            href="#"
            className="text-blue-600 underline"
            onClick={(e) => e.stopPropagation()}
          >
            Terms & Conditions
          </a>
        </label>
      </div>
    </form>
  );
}

export default SignupForm;
