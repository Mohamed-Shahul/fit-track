import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useUser from "../../services/useUser";
import { deleteSplit, saveSplit } from "../../services/user-service";
import {
  createExercise,
  DAYS,
  getExercises,
  getToday,
} from "../../utilis/workout";

const emptySplit = (splitName) => ({
  splitName,
  ...Object.fromEntries(DAYS.map((day) => [day, {}])),
});

const useCreateWorkout = () => {
  const navigate = useNavigate();
  const { user, error: loadError, isLoading: isLoadingUser, retry } = useUser();

  // MARK: States
  const [isDelete, setIsDelete] = useState({ state: false });
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [radioButtonValue, setRadioButtonValue] = useState("create");
  const [selectedDay, setSelectedDay] = useState(getToday);
  const [selectedSplit, setSelectedSplit] = useState("");
  const [workoutDetails, setWorkoutDetails] = useState({});
  const [draggedIndex, setDraggedIndex] = useState(null);

  const savedDetails = user?.details || {};
  const splitList = Object.keys(savedDetails);
  const workoutList = getExercises(workoutDetails, selectedSplit, selectedDay);

  // MARK: Handle workout list
  const updateWorkoutList = (getList) => {
    setErrorMsg("");
    setWorkoutDetails((prev) => {
      const split = prev[selectedSplit] || emptySplit(selectedSplit);
      const list = getList(split[selectedDay]?.workoutList || []);
      return {
        ...prev,
        [selectedSplit]: {
          ...split,
          [selectedDay]: { ...split[selectedDay], workoutList: list },
        },
      };
    });
  };

  const handleAddWorkout = () =>
    updateWorkoutList((list) => [...list, createExercise()]);

  const handleRemoveWorkout = (index) => {
    updateWorkoutList((list) => list.filter((_, i) => i !== index));
    setIsDelete({ state: false });
  };

  const handleWorkoutOnChange = (e, index) => {
    const name = e.target.value;
    updateWorkoutList((list) =>
      list.map((row, i) => (i === index ? { ...row, name } : row))
    );
  };

  const handleLinksOnChange = (index, links) =>
    updateWorkoutList((list) =>
      list.map((row, i) => (i === index ? { ...row, links } : row))
    );

  const handleMoveWorkout = (from, to) => {
    if (from === to || to < 0 || to >= workoutList.length) return;
    updateWorkoutList((list) => {
      const next = [...list];
      next.splice(to, 0, ...next.splice(from, 1));
      return next;
    });
  };

  const handleDrop = (index) => {
    if (draggedIndex !== null) handleMoveWorkout(draggedIndex, index);
    setDraggedIndex(null);
  };

  // MARK: Handle split selection
  const handleModeOnChange = (mode) => {
    setRadioButtonValue(mode);
    setSelectedSplit("");
    setWorkoutDetails({});
    setErrorMsg("");
  };

  // Renaming carries the exercises already entered over to the new name.
  const handleSplitNameOnChange = (name) => {
    setErrorMsg("");
    setWorkoutDetails((prev) => ({
      [name]: {
        ...(prev[selectedSplit] || emptySplit(name)),
        splitName: name,
      },
    }));
    setSelectedSplit(name);
  };

  const handleSplitSelectionFetch = (split) => {
    setErrorMsg("");
    setSelectedSplit(split);
    setWorkoutDetails((prev) => ({
      ...prev,
      [split]: prev[split] || savedDetails[split],
    }));
  };

  // MARK: Handle save
  const findProblem = (name) => {
    if (!name) return "Enter a split name.";
    if (radioButtonValue === "create" && splitList.includes(name)) {
      return `You already have a split called "${name}". Choose Edit to change it.`;
    }
    const unnamedDay = DAYS.find((day) =>
      getExercises(workoutDetails, selectedSplit, day).some(
        (row) => !row.name?.trim()
      )
    );
    if (unnamedDay) return `Name or remove the empty exercise on ${unnamedDay}.`;
    if (!navigator.onLine) return "You are offline. Reconnect to save.";
    return "";
  };

  const handleSaveWorkout = async () => {
    const isCreate = radioButtonValue === "create";
    const name = isCreate ? selectedSplit.trim() : selectedSplit;
    const problem = findProblem(name);
    setErrorMsg(problem);
    if (problem) return;

    setIsLoading(true);
    try {
      const split = workoutDetails[selectedSplit];
      await saveSplit(name, isCreate ? { ...split, splitName: name } : split);
      navigate("/home");
    } catch (error) {
      console.error("Error saving split:", error);
      setErrorMsg("The split could not be saved. Try again.");
      setIsLoading(false);
    }
  };

  const handleDeleteSplit = async () => {
    setIsDelete({ state: false });
    if (!navigator.onLine) {
      setErrorMsg("You are offline. Reconnect to delete.");
      return;
    }
    setErrorMsg("");
    setIsLoadingDelete(true);
    try {
      await deleteSplit(selectedSplit);
      navigate("/home");
    } catch (error) {
      console.error("Error deleting split:", error);
      setErrorMsg("The split could not be deleted. Try again.");
      setIsLoadingDelete(false);
    }
  };

  return {
    navigate,
    loadError,
    isLoadingUser,
    retry,
    errorMsg,
    isDelete,
    setIsDelete,
    isLoading,
    isLoadingDelete,
    radioButtonValue,
    splitList,
    workoutDetails,
    setWorkoutDetails,
    workoutList,
    selectedDay,
    setSelectedDay,
    selectedSplit,
    handleModeOnChange,
    handleSplitNameOnChange,
    handleSplitSelectionFetch,
    handleAddWorkout,
    handleRemoveWorkout,
    handleWorkoutOnChange,
    handleLinksOnChange,
    handleMoveWorkout,
    setDraggedIndex,
    handleDrop,
    handleSaveWorkout,
    handleDeleteSplit,
  };
};

export default useCreateWorkout;
