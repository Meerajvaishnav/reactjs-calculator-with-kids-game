import React, { useState } from "react";
import "./App.css";

function App() {
  // Calculator states
  const [display, setDisplay] = useState("");
  const [num1, setNum1] = useState(null);
  const [operator, setOperator] = useState(null);

  // Game states
  const [showGame, setShowGame] = useState(false);
  const [a, setA] = useState(Math.floor(Math.random() * 10));
  const [b, setB] = useState(Math.floor(Math.random() * 10));
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");

  // ---------- Calculator Logic ----------
  const handleNumber = (val) => setDisplay(display + val);

  const handleOperator = (op) => {
    if (display === "") return;
    setNum1(parseFloat(display));
    setOperator(op);
    setDisplay("");
  };

  const calculate = () => {
    const num2 = parseFloat(display);
    let result = 0;

    switch (operator) {
      case "+":
        result = num1 + num2;
        break;
      case "-":
        result = num1 - num2;
        break;
      case "*":
        result = num1 * num2;
        break;
      case "/":
        result = num2 === 0 ? "Error" : num1 / num2;
        break;
      default:
        return;
    }

    setDisplay(result.toString());
    setNum1(null);
    setOperator(null);
  };

  const clear = () => {
    setDisplay("");
    setNum1(null);
    setOperator(null);
  };

  // ---------- Kids Game Logic ----------
  const newQuestion = () => {
    setA(Math.floor(Math.random() * 10));
    setB(Math.floor(Math.random() * 10));
    setAnswer("");
    setMessage("");
  };

  const checkAnswer = () => {
    if (Number(answer) === a + b) {
      setScore(score + 1);
      setMessage("🎉 Correct!");
    } else {
      setMessage("❌ Try Again!");
    }
    setTimeout(newQuestion, 1500);
  };

  // ---------- Game Screen ----------
  if (showGame) {
    return (
      <div className="calculator">
        <h2>Kids Math Game 🎮</h2>
        <h3>{a} + {b} = ?</h3>

        <input
          type="number"
          placeholder="Enter your answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        <br /><br />
        <button onClick={checkAnswer}>Check</button>

        <h3>{message}</h3>
        <h3>Score: {score}</h3>

        <button className="red" onClick={() => setShowGame(false)}>
          Back to Calculator
        </button>
      </div>
    );
  }

  // ---------- Calculator Screen ----------
  return (
    <div className="calculator">
      <h2>Calculator with Kids Game</h2>
      <input value={display} readOnly />

      <div className="buttons">
        <button onClick={clear}>C</button>
        <button onClick={() => handleOperator("/")}>÷</button>
        <button onClick={() => handleOperator("*")}>×</button>
        <button onClick={() => handleOperator("-")}>−</button>

        <button onClick={() => handleNumber("7")}>7</button>
        <button onClick={() => handleNumber("8")}>8</button>
        <button onClick={() => handleNumber("9")}>9</button>
        <button onClick={() => handleOperator("+")}>+</button>

        <button onClick={() => handleNumber("4")}>4</button>
        <button onClick={() => handleNumber("5")}>5</button>
        <button onClick={() => handleNumber("6")}>6</button>

        <button onClick={() => handleNumber("1")}>1</button>
        <button onClick={() => handleNumber("2")}>2</button>
        <button onClick={() => handleNumber("3")}>3</button>

        <button onClick={() => handleNumber("0")}>0</button>
        <button className="green" onClick={calculate}>=</button>
      </div>

      <div className="game-btn-container">
        <button className="game-btn" onClick={() => setShowGame(true)}>
          🎮 Play Kids Game
        </button>
      </div>
    </div>
  );
}

export default App;
