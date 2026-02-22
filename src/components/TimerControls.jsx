import { useEffect, useRef } from "react";
const TimerControls = ({ toggleTimer, resetTimer, isRunning }) => {
  const startButtonRef = useRef(null);

  useEffect(() => {
    if (startButtonRef.current) {
      startButtonRef.current.focus();
    }
  }, []);
  return (
    <div className="flex gap-2 mt-6">
      <button
        ref={startButtonRef}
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
  );
};

export default TimerControls;
