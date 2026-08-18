import React, { useState } from "react";
import Display from "./Display";
import Button from "./Button";

function Calculator() {
  const [display, setDisplay] = useState("0");

  const handleClick = (value) => {
    if (value === "C") {
      setDisplay("0");
      return;
    }

    if (value === "=") {
      try {
        setDisplay(eval(display).toString());
      } catch {
        setDisplay("Error");
      }
      return;
    }

    if (display === "0") {
      setDisplay(value);
    } else {
      setDisplay(display + value);
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "C", "+",
    "="
  ];

  return (
    <div className="calculator">
      <Display value={display} />

      <div className="buttons">
        {buttons.map((button, index) => (
          <Button
            key={index}
            value={button}
            onClick={handleClick}
          />
        ))}
      </div>
    </div>
  );
}

export default Calculator;