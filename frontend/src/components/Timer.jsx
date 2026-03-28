import { useEffect, useState } from "react";

const Timer = ({ time, onFinish }) => {
  const [seconds, setSeconds] = useState(time);

  useEffect(() => {
    if (seconds === 0) {
      onFinish();
      return;
    }

    const interval = setInterval(() => {
      setSeconds((s) => s - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [seconds]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const isLowTime = seconds < 60;

  return (
    <div className={`text-center p-3 rounded-lg border ${
      isLowTime
        ? 'bg-red-500/20 border-red-500/30 text-red-300'
        : 'bg-white/10 border-white/20 text-white'
    }`}>
      <div className="text-2xl font-bold">
        {minutes}:{remainingSeconds.toString().padStart(2, '0')}
      </div>
      <div className={`text-xs ${isLowTime ? 'text-red-400' : 'text-gray-400'}`}>
        {isLowTime ? 'Hurry up!' : 'Time Left'}
      </div>
    </div>
  );
};

export default Timer;
