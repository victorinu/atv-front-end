import { useEffect, useState } from "react";
import "./App.css";

const TIMES = {
  pomodoro: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

type Mode = "pomodoro" | "shortBreak" | "longBreak";

function App() {
  const [mode, setMode] = useState<Mode>("pomodoro");
  const [timeLeft, setTimeLeft] = useState(TIMES.pomodoro);
  const [running, setRunning] = useState(false);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    let interval: number;

    if (running && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    if (timeLeft === 0) {
      alert("Tempo finalizado!");

      if (mode === "pomodoro") {
        setCycles((prev) => prev + 1);
        setMode("shortBreak");
        setTimeLeft(TIMES.shortBreak);
      } else {
        setMode("pomodoro");
        setTimeLeft(TIMES.pomodoro);
      }

      setRunning(false);
    }

    return () => clearInterval(interval);
  }, [running, timeLeft, mode]);

  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}`;
  };

  const changeMode = (newMode: Mode) => {
    setMode(newMode);
    setTimeLeft(TIMES[newMode]);
    setRunning(false);
  };

  return (
    <div className="container">
      <h1>🍅 Chronos Pomodoro</h1>

      <div className="modes">
        <button onClick={() => changeMode("pomodoro")}>Pomodoro</button>
        <button onClick={() => changeMode("shortBreak")}>Pausa Curta</button>
        <button onClick={() => changeMode("longBreak")}>Pausa Longa</button>
      </div>

      <div className="timer">{formatTime()}</div>

      <div className="controls">
        <button onClick={() => setRunning(true)}>Iniciar</button>
        <button onClick={() => setRunning(false)}>Pausar</button>
        <button
          onClick={() => {
            setRunning(false);
            setTimeLeft(TIMES[mode]);
          }}
        >
          Reiniciar
        </button>
      </div>

      <p>Ciclos concluídos: {cycles}</p>
    </div>
  );
}

export default App;