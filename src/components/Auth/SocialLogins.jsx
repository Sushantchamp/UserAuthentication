import { SiFacebook, SiApple, SiPaypal } from "react-icons/si";
import { FcGoogle } from "react-icons/fc";

export default function SocialLogins() {
  const socialIcons = [
  { icon: <FcGoogle className="w-6 h-6" />, label: "Google" },
  { icon: <SiFacebook className="text-[#1877F2]" />, label: "Facebook" },
  { icon: <SiApple className="text-black dark:text-white" />, label: "Apple" },
  { icon: <SiPaypal className="text-[#00457C]" />, label: "PayPal" },
  ];

  return (
    <div className="mt-6">
      <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-3">
        Or continue with
      </p>
      <div className="flex justify-center space-x-4">
        {socialIcons.map((s, id) => (
          <button
            key={id}
            aria-label={`Sign in with ${s.label}`}
            className="p-2 rounded-full border border-gray-300 dark:border-gray-600 
                       hover:bg-gray-200 dark:hover:bg-gray-700 
                       transition-colors text-xl"
          >
            {s.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
