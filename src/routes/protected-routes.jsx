import { lazy, useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import MyProvider from "../components/context/my-provider";

const loadHome = () => import("../components/home/home-view");
const loadCreate = () =>
  import("../components/create-workout/create-workout-view");
const loadToday = () =>
  import("../components/todays-workout/todays-workout-view");

const Home = lazy(loadHome);
const CreateWorkoutPlan = lazy(loadCreate);
const TodaysWorkoutPlan = lazy(loadToday);

const ProtectedRoutes = () => {
  // Fetch the remaining screens once the first is up, so navigation is instant.
  useEffect(() => {
    const timer = setTimeout(() => {
      [loadHome, loadCreate, loadToday].forEach((load) =>
        load().catch(() => {})
      );
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MyProvider>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/create-workout" element={<CreateWorkoutPlan />} />
        <Route path="/todays-workout" element={<TodaysWorkoutPlan />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </MyProvider>
  );
};

export default ProtectedRoutes;
