import { useEffect, useState } from "react";
import { APP_LOGO_DARK } from "@/const";

export default function CoverOverlay() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!isVisible) return;

    const handleInteraction = () => {
      setIsVisible(false);
    };

    // Listen for click, scroll, or keypress
    window.addEventListener("click", handleInteraction);
    window.addEventListener("scroll", handleInteraction);
    window.addEventListener("keydown", handleInteraction);

    return () => {
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("scroll", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2A44] transition-opacity duration-700 ease-out"
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      <div className="flex flex-col items-center gap-6">
        <img
          src={APP_LOGO_DARK}
          alt="ANAXA Logo"
          className="w-96 h-auto object-contain animate-pulse"
        />
        <p className="text-white/70 text-sm mt-4">Click, scroll, or press any key to continue</p>
      </div>
    </div>
  );
}
