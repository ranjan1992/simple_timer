import { useState, useRef } from "react";
const App = () => {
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
      <h2 className="text-6xl font-bold mb-2">⏳ Timer: {time}</h2>

      <div className="flex gap-2 mt-6">
        <button
          className="bg-green-500 px-4 py-2 rounded-lg text-white hover:bg-green-700 transition duration-500 cursor-pointer"
          onClick={toggleTimer}
        >
          {isRunning ? "Pause" : "Start"}
        </button>

        <button
          className="bg-red-500 px-4 py-2 rounded-lg text-white hover:bg-red-700 transition duration-500 cursor-pointer"
          onClick={resetTimer}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default App;
