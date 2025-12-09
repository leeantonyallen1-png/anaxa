import { useEffect, useState } from "react";
import { APP_LOGO_DARK } from "@/const";

export default function CoverOverlay() {
  const [isVisible, setIsVisible] = useState(true);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    // Start fade out after 2.5 seconds
    const fadeTimer = setTimeout(() => {
      setOpacity(0);
    }, 2500);

    // Remove component completely after fade completes
    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 3500); // 2.5s delay + 1s fade duration

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2A44] transition-opacity duration-1000 ease-out pointer-events-none"
      style={{ opacity }}
    >
      <div className="flex flex-col items-center gap-6">
        <img
          src={APP_LOGO_DARK}
          alt="ANAXA Logo"
          className="w-96 h-auto object-contain"
          style={{
            animation: "fadeInScale 1s ease-out"
          }}
        />
      </div>
      <style>{`
        @keyframes fadeInScale {
          0% {
            opacity: 0;
            transform: scale(0.95);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
