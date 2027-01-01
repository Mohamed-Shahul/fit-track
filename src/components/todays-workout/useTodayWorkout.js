import { useCallback, useEffect, useRef, useState } from "react";
import useUser from "../../services/useUser";
import { saveDay } from "../../services/user-service";
import {
  chooseTodaySplit,
  cleanNumber,
  getExercises,
  getToday,
  getTodaySplit,
} from "../../utilis/workout";

const useTodaysWokout = () => {
  const { user, error, isLoading, retry } = useUser();

  // MARK: States
  const [details, setDetails] = useState(null);
  const [selectedDay, setSelectedDay] = useState(getToday);
  const [selectedSplit, setSelectedSplit] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [saveStatus, setSaveStatus] = useState("idle"); // idle | saving | saved | error

  // The latest details, readable from save() without waiting for a render.
  const detailsRef = useRef(null);
  const unsavedRef = useRef(new Map()); // "split day" key -> [split, day]
  const saveIdRef = useRef(0);

  // Take the loaded data once; from then on this screen owns the edits.
  useEffect(() => {
    if (!user || detailsRef.current) return;
    detailsRef.current = user.details;
    setDetails(user.details);
    setSelectedSplit(getTodaySplit(user.details));
  }, [user]);

  // MARK: Save
  const save = useCallback(async () => {
    const pending = [...unsavedRef.current];
    if (!pending.length) return;
    unsavedRef.current.clear();
    saveIdRef.current += 1;
    const saveId = saveIdRef.current;
    setSaveStatus("saving");

    const results = await Promise.allSettled(
      pending.map(([, [split, day]]) =>
        saveDay(split, day, detailsRef.current[split][day])
      )
    );
    results.forEach((result, i) => {
      if (result.status === "rejected") {
        console.error("Error saving workout:", result.reason);
        unsavedRef.current.set(...pending[i]);
      }
    });
    if (saveId === saveIdRef.current) {
      setSaveStatus(
        results.some(({ status }) => status === "rejected") ? "error" : "saved"
      );
    }
  }, []);

  // Fields save on blur, which does not fire on the browser's back gesture or
  // when the phone is locked mid-edit.
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === "hidden") save();
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      save();
    };
  }, [save]);

  // MARK: Onchange
  const updateExercise = (getChanges) => {
    const workoutList = getExercises(
      detailsRef.current,
      selectedSplit,
      selectedDay
    ).map((row, i) =>
      i === selectedIndex ? { ...row, ...getChanges(row) } : row
    );
    const split = detailsRef.current[selectedSplit];
    detailsRef.current = {
      ...detailsRef.current,
      [selectedSplit]: {
        ...split,
        [selectedDay]: { ...split[selectedDay], workoutList },
      },
    };
    unsavedRef.current.set(JSON.stringify([selectedSplit, selectedDay]), [
      selectedSplit,
      selectedDay,
    ]);
    setDetails(detailsRef.current);
  };

  const repsOnChange = (set, value) =>
    updateExercise((row) => ({
      reps: { ...row.reps, [`set${set}Reps`]: cleanNumber(value) },
    }));

  const weightsOnChange = (set, value) =>
    updateExercise((row) => ({
      weights: { ...row.weights, [`set${set}Weights`]: cleanNumber(value) },
    }));

  const notesOnChange = (notes) => updateExercise(() => ({ notes }));

  const linksOnChange = (links) => {
    updateExercise(() => ({ links }));
    save();
  };

  const handleSplitOnChange = (split) => {
    // Browsing another day should not change what is planned for today.
    if (selectedDay === getToday()) chooseTodaySplit(split);
    setSelectedSplit(split);
    setSelectedIndex(0);
  };

  const handleDayOnChange = (day) => {
    setSelectedDay(day);
    setSelectedIndex(0);
  };

  const workoutList = getExercises(details, selectedSplit, selectedDay);

  return {
    isLoading: isLoading || (!error && !details),
    error,
    retry,
    splitList: Object.keys(details || {}),
    workoutList,
    exercise: workoutList[selectedIndex],
    selectedDay,
    selectedSplit,
    selectedIndex,
    setSelectedIndex,
    handleDayOnChange,
    handleSplitOnChange,
    repsOnChange,
    weightsOnChange,
    notesOnChange,
    linksOnChange,
    handleUpdate: save,
    saveStatus,
  };
};

export default useTodaysWokout;
