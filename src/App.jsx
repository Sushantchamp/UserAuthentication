import { useEffect, useState } from "react";
import { ThemeProvider } from "./contexts/Theme.js";
import ThemeBtn from "./components/UI/ThemeBtn.jsx";
import AuthForm from "./components/Auth/AuthForm.jsx";

function App() {
  const [themeMode, setThemeMode] = useState("light");

  const lightTheme = () => setThemeMode("light");
  const darkTheme = () => setThemeMode("dark");

  useEffect(() => {
    document.querySelector("html").classList.remove("light", "dark");
    document.querySelector("html").classList.add(themeMode);
  }, [themeMode]);

  return (
    <ThemeProvider value={{ themeMode, lightTheme, darkTheme }}>
      <div className="min-h-screen flex items-center justify-center bg-white text-black dark:bg-gray-900 dark:text-white p-6">
        <div
          className="w-full max-w-md rounded-2xl p-6 transition-shadow duration-300"
          style={{
            boxShadow:
              themeMode === "dark"
                ? "0 5px 40px rgba(59,130,246,0.6), 0 5px 15px rgba(59,130,246,0.2)" // bluish glow in dark
                : "0 5px 40px rgba(100,100,100,0.4), 0 5px 15px rgba(100,100,100,0.15)", // grey glow in light
          }}
        >
          {/* Theme toggle button */}
          <div className="flex justify-end mb-4">
            <ThemeBtn />
          </div>

          {/* Authentication form */}
          <AuthForm />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
