import { useRef } from "react";

function OTPInput({ length = 4, value, onChange }) {
  const inputsRef = useRef([]);

  const handleChange = (e, index) => {
    const val = e.target.value.replace(/[^0-9]/g, "");

    const newValue = value.split("");
    newValue[index] = val ? val[val.length - 1] : "";
    onChange(newValue.join(""));

    if (val && index < length - 1) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const newValue = value.split("");

      if (value[index]) {
        newValue[index] = "";
        onChange(newValue.join(""));
      } else if (index > 0) {
        newValue[index - 1] = "";
        onChange(newValue.join(""));
        inputsRef.current[index - 1].focus();
      }
    }

    if (e.key === "Delete") {
      e.preventDefault();
      const newValue = value.split("");
      if (value[index]) {
        newValue[index] = "";
        onChange(newValue.join(""));
      }
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputsRef.current[index - 1].focus();
    }
    if (e.key === "ArrowRight" && index < length - 1) {
      inputsRef.current[index + 1].focus();
    }
  };

  return (
    <div className="flex gap-3 justify-center">
      {Array.from({ length }).map((_, index) => (
        <input
          key={index}
          ref={(el) => (inputsRef.current[index] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={value[index] || ""}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          className="w-14 h-14 text-center text-xl font-medium 
                     border-2 border-gray-300 dark:border-gray-600 
                     rounded-lg 
                     focus:border-blue-500 dark:focus:border-blue-400 
                     focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 
                     bg-white dark:bg-gray-800 
                     transition-colors"
        />
      ))}
    </div>
  );
}

export default OTPInput;
