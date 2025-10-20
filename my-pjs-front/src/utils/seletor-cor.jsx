import React, { useState } from "react";
import { HexColorPicker, HexColorInput } from "react-colorful";

// Funções utilitárias
function hexToRgb(hex) {
  let r = 0, g = 0, b = 0;
  if (hex.length === 7) {
    r = parseInt(hex.slice(1, 3), 16);
    g = parseInt(hex.slice(3, 5), 16);
    b = parseInt(hex.slice(5, 7), 16);
  }
  return { r, g, b };
}

function rgbToHex(r, g, b) {
  return (
    "#" +
    [r, g, b]
      .map((x) => {
        const hex = x.toString(16);
        return hex.length === 1 ? "0" + hex : hex;
      })
      .join("")
  );
}

export default function SeletorCor() {
  const [color, setColor] = useState("#173E78");
  const { r, g, b } = hexToRgb(color);

  const handleRgbChange = (newR, newG, newB) => {
    setColor(rgbToHex(newR, newG, newB));
  };

  return (
    <div className="hex-color-container">
      <h2 className="text-lg">Selecione uma cor:</h2>

      {/* Picker visual */}
      <HexColorPicker color={color} onChange={setColor} />

      {/* Input HEX */}
      <div className="text-lg">
        <span>#</span>
        <HexColorInput
          color={color}
          onChange={setColor}
          prefixed={false}
          className="border px-2 py-1 rounded"
        />
      </div>

      {/* Inputs RGB */}
      <div className="text-lg">
        <input
          type="number"
          value={r}
          min="0"
          max="255"
          onChange={(e) => handleRgbChange(+e.target.value, g, b)}
          className="w-16 border px-2 py-1 rounded"
        />
        <input
          type="number"
          value={g}
          min="0"
          max="255"
          onChange={(e) => handleRgbChange(r, +e.target.value, b)}
          className="w-16 border px-2 py-1 rounded"
        />
        <input
          type="number"
          value={b}
          min="0"
          max="255"
          onChange={(e) => handleRgbChange(r, g, +e.target.value)}
          className="w-16 border px-2 py-1 rounded"
        />
      </div>

      {/* Preview */}
      <div
        className="text-lg"
        style={{ backgroundColor: color }}
      ></div>

      <p className="text-lg">HEX: {color} | RGB: {r}, {g}, {b}</p>
    </div>
  );
}
