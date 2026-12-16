"use client";

import { useEffect, useState } from "react";
import Snowfall from "react-snowfall";

export function SeasonalSnowfall() {
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [snowflakeCount, setSnowflakeCount] = useState(20);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 900px)");

    const updatePreferences = () => {
      setMotionAllowed(!reducedMotion.matches);
      setSnowflakeCount(desktop.matches ? 34 : 20);
    };

    updatePreferences();
    reducedMotion.addEventListener("change", updatePreferences);
    desktop.addEventListener("change", updatePreferences);

    return () => {
      reducedMotion.removeEventListener("change", updatePreferences);
      desktop.removeEventListener("change", updatePreferences);
    };
  }, []);

  if (!motionAllowed) return null;

  return (
    <div className="seasonal-snowfall" aria-hidden="true">
      <Snowfall
        changeFrequency={320}
        color="#e0e5f0"
        opacity={[0.2, 0.5]}
        radius={[0.5, 2.4]}
        snowflakeCount={snowflakeCount}
        speed={[0.25, 0.75]}
        wind={[-0.25, 0.35]}
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: 4,
        }}
      />
    </div>
  );
}
