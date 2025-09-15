import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  // Handle number/operator click
  const handleClick = (value) => {
    // Reset if previous input was Error
    if (input === "Govindha") setInput("");

    // Prevent starting with operator
    if (["+", "-", "*", "/"].includes(value) && input === "") return;

    // Prevent consecutive operators
    const lastChar = input.slice(-1);
    if (
      ["/", "*", "-", "+"].includes(value) &&
      ["/", "*", "-", "+"].includes(lastChar)
    )
      return;

    // Prevent multiple decimals in the current number
    if (value === "." && lastChar === ".") return;

    setInput((prev) => prev + value);
  };

  // Clear input
  const handleClear = () => setInput("");

  // Evaluate input
  const handleEqual = () => {
    try {
      // eslint-disable-next-line no-eval
      const evalResult = eval(input);
      setInput(evalResult.toString());
    } catch (error) {
      setInput("Govindha");
      setTimeout(() => {
        setInput("0");
      }, 4000);
    }
  };

  // Buttons
  const buttons = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    ".",
    "=",
    "+",
  ];

  return (
    <div className="calculator">
      <div className="display">{input || "0"}</div>
      <div className="buttons">
        <button className="clear-btn" onClick={handleClear}>
          C
        </button>
        {buttons.map((btn) => (
          <button
            key={btn}
            className={
              ["/", "*", "-", "+", "="].includes(btn) ? "operator-btn" : ""
            }
            onClick={() => (btn === "=" ? handleEqual() : handleClick(btn))}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
