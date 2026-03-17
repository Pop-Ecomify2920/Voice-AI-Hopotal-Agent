import { useState, useEffect } from "react";

export function useOnboarding() {
  const [completed, setCompleted] = useState(() => {
    return localStorage.getItem("cat-onboarding-complete") === "true";
  });

  const complete = () => {
    localStorage.setItem("cat-onboarding-complete", "true");
    setCompleted(true);
  };

  const reset = () => {
    localStorage.removeItem("cat-onboarding-complete");
    setCompleted(false);
  };

  return { completed, complete, reset };
}

export function useThemeMode() {
  const [mode, setMode] = useState<"light" | "dark">(() => {
    return (localStorage.getItem("cat-theme") as "light" | "dark") || "light";
  });

  useEffect(() => {
    localStorage.setItem("cat-theme", mode);
    document.documentElement.classList.toggle("dark", mode === "dark");
  }, [mode]);

  return { mode, setMode, toggle: () => setMode(m => m === "light" ? "dark" : "light") };
}

export function useLanguage() {
  const [language, setLang] = useState(() => {
    return localStorage.getItem("cat-language") || "";
  });

  const setLanguage = (code: string) => {
    localStorage.setItem("cat-language", code);
    setLang(code);
  };

  return { language, setLanguage };
}

export function useUsername() {
  const [username, setUser] = useState(() => {
    return localStorage.getItem("cat-username") || "";
  });

  const setUsername = (name: string) => {
    localStorage.setItem("cat-username", name);
    setUser(name);
  };

  return { username, setUsername };
}
