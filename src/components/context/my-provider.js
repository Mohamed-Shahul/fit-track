import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import MyContext from "./my-context";

// Elapsed time comes from timestamps rather than counted ticks, because phones
// pause timers while the screen is locked.
const MyProvider = ({ children }) => {
  const startedAtRef = useRef(0);
  const accumulatedRef = useRef(0);
  const [isPlay, setIsPlay] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!isPlay) return undefined;
    startedAtRef.current = Date.now();
    const elapsed = () =>
      accumulatedRef.current + Date.now() - startedAtRef.current;
    const timer = setInterval(
      () => setSeconds(Math.floor(elapsed() / 1000)),
      250
    );
    return () => {
      clearInterval(timer);
      accumulatedRef.current = elapsed();
    };
  }, [isPlay]);

  const handlePlayPause = useCallback(() => setIsPlay((prev) => !prev), []);

  const handleReset = useCallback(() => {
    // Zero both, so the cleanup above cannot carry old time over.
    accumulatedRef.current = 0;
    startedAtRef.current = Date.now();
    setSeconds(0);
    setIsPlay(false);
  }, []);

  const value = useMemo(
    () => ({ handlePlayPause, handleReset, seconds, isPlay }),
    [handlePlayPause, handleReset, seconds, isPlay]
  );

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
};

export default MyProvider;
