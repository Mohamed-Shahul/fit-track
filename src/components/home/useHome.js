import { useState } from "react";
import useUser from "../../services/useUser";
import {
  chooseTodaySplit,
  getExercises,
  getToday,
  getTodaySplit,
} from "../../utilis/workout";

const useHome = () => {
  const { user, error, isLoading, retry } = useUser({ refresh: true });
  const today = getToday();
  const [chosenSplit, setChosenSplit] = useState("");
  const split = user?.details[chosenSplit]
    ? chosenSplit
    : getTodaySplit(user?.details);

  const handleSplitOnChange = (value) => {
    chooseTodaySplit(value);
    setChosenSplit(value);
  };

  return {
    isLoading,
    error,
    retry,
    today,
    split,
    exercises: getExercises(user?.details, split, today),
    splitList: Object.keys(user?.details || {}),
    handleSplitOnChange,
    userName: localStorage.getItem("USER_NAME"),
  };
};

export default useHome;
