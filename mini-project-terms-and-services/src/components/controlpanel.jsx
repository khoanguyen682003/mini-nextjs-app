"use client";

import { useEffect, useRef } from "react";
import { Sun, Moon } from "lucide-react";

function ControlPanel({ contrast, setContrast }) {
  const colorInputRef = useRef(null);
  const lastColor = useRef("#ffffff");

  useEffect(() => {
    if (contrast) {
      // dark mode → body nền đen
      document.body.style.backgroundColor = "#000000";
      document.body.classList.add("contrast-dark");
      document.body.classList.remove("contrast-light");
    } else {
      // light mode → body nền theo màu đã chọn
      document.body.style.backgroundColor = lastColor.current;
      document.body.classList.add("contrast-light");
      document.body.classList.remove("contrast-dark");
    }
  }, [contrast]);

  const handleColorChange = (e) => {
    const color = e.target.value;
    lastColor.current = color;

    if (!contrast) {
      document.body.style.backgroundColor = color;
    }
    document.getElementById("color-code").textContent = color;
  };

  return (
    <div id="day-light">
      <p id="color-code"></p>

      <p id="p-contrast">
        <Sun />
      </p>

      <label className="switch">
        <input
          type="checkbox"
          checked={contrast}
          onChange={() => setContrast(!contrast)}
        />
        <span className="slider"></span>
      </label>

      <p id="p-contrast">
        <Moon />
      </p>

      <button
        className="my-button"
        onClick={() => colorInputRef.current.click()}
      />

      <input
        type="color"
        ref={colorInputRef}
        style={{ display: "none" }}
        onChange={handleColorChange}
        defaultValue="#ffffff"
      />
    </div>
  );
}

export default ControlPanel;
