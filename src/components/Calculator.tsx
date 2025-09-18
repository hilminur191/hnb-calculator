"use client";

import { useState, useEffect } from "react";

export default function Calculator() {
  const [display, setDisplay] = useState<string>("");

  const buttons = [
    "C",
    "DEL",
    "",
    "÷",
    "7",
    "8",
    "9",
    "×",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    "0",
    ".",
    "=",
  ];

  const calculate = (expression: string) => {
    try {
      const sanitized = expression.replace(/×/g, "*").replace(/÷/g, "/");
      const result = eval(sanitized);
      return result.toString();
    } catch {
      return "Error";
    }
  };

  const handleClick = (val: string) => {
    if (val === "C") return setDisplay("");
    if (val === "DEL") return setDisplay((d) => d.slice(0, -1));
    if (val === "=") return setDisplay((d) => calculate(d));
    setDisplay((d) => d + val);
  };

  // keyboard support
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (/[0-9.+\-*/]/.test(e.key)) {
        setDisplay((d) => d + e.key);
      } else if (e.key === "Enter") {
        setDisplay((d) => calculate(d));
      } else if (e.key === "Backspace") {
        setDisplay((d) => d.slice(0, -1));
      } else if (e.key === "Escape") {
        setDisplay("");
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-4 max-w-sm sm:max-w-md mx-auto">
      <h1 className="text-center">HNB Calculator</h1>
      <div className="mb-4 p-3 rounded bg-gray-100 dark:bg-gray-700 min-h-[3rem] text-right text-2xl font-mono break-words">
        {display || "0"}
      </div>

      <div className="grid grid-cols-4 gap-3">
        {buttons.map((b) => {
          const isAction = ["C", "DEL"].includes(b);
          const isEqual = b === "=";
          const isOperator = ["+", "-", "x", "÷"].includes(b);

          return (
            <button
              key={b}
              onClick={() => handleClick(b)}
              className={`p-3 rounded text-lg font-medium active:scale-95 transition ${
                isAction
                  ? "bg-red-200 hover:bg-red-300 dark:bg-red-600 dark:hover:bg-red-700"
                  : ""
              } ${
                isEqual
                  ? "bg-blue-500 text-white hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700"
                  : ""
              } ${
                isOperator
                  ? "bg-yellow-200 hover:bg-yellow-300 dark:bg-yellow-600 dark:hover:bg-yellow-700"
                  : ""
              } ${
                !isAction && !isEqual && !isOperator
                  ? "bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700"
                  : ""
              }`}
            >
              {b}
            </button>
          );
        })}
      </div>
    </div>
  );
}
