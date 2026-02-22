import TimerControls from "./TimerControls";
import TimerDisplay from "./TimerDisplay";
import { useState, useRef } from "react";
const Timer = () => {
  const timerRef = useRef(null);

  const [time, setTime] = useState(0);

  const [isRunning, setIsRunning] = useState(false);

  const toggleTimer = () => {
    if (isRunning) {
      // Clear interval to stop the timer
      clearInterval(timerRef.current);
      timerRef.current = null;
    } else {
      // Start Timer
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setTime(0);
    timerRef.current = null;
  };
  return (
    <div className="bg-gray-100 max-w-md flex flex-col justify-center items-center mx-auto mt-4 px-2 py-8">
      <TimerDisplay time={time} />
      <TimerControls
        isRunning={isRunning}
        toggleTimer={toggleTimer}
        resetTimer={resetTimer}
      />
    </div>
  );
};

export default Timer;
