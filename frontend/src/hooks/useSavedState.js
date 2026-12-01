import { useEffect, useState } from "react";

export default function useSavedState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Could not save local data:", error);
    }
  }, [key, value]);

  useEffect(() => {
    function syncFromStorage(event) {
      if (event.key !== key) return;
      try {
        setValue(event.newValue ? JSON.parse(event.newValue) : initialValue);
      } catch {
        setValue(initialValue);
      }
    }

    window.addEventListener("storage", syncFromStorage);
    return () => window.removeEventListener("storage", syncFromStorage);
  }, [key, initialValue]);

  return [value, setValue];
}
