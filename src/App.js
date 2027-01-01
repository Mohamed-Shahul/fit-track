import { lazy, Suspense, useCallback, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import ThemeColorProvider from "./components/context/theme-color-provider";
import ProtectedRoutes from "./routes/protected-routes";
import PrivateRoute from "./routes/ptivate-routes";
import Intro from "./components/common/intro";
import PageLoader from "./components/common/page-loader";
import { isAuthenticated } from "./utilis/auth";
import { preloadDatabase } from "./services/user-service";

const LandingView = lazy(() => import("./components/landing/landing-view"));
const LogInView = lazy(() => import("./components/log-in/log-in-view"));
const SignUpView = lazy(() => import("./components/sign-up/sign-up-view"));

// Signed-in screens need the database, so fetch it alongside their own code.
if (isAuthenticated()) preloadDatabase();

const PublicRoute = ({ children }) =>
  isAuthenticated() ? <Navigate to="/home" replace /> : children;

function App() {
  const [isIntroOpen, setIsIntroOpen] = useState(true);
  const closeIntro = useCallback(() => setIsIntroOpen(false), []);

  return (
    <ThemeColorProvider>
      {isIntroOpen ? <Intro onDone={closeIntro} /> : null}
      <div inert={isIntroOpen}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route
              path="/"
              element={
                <PublicRoute>
                  <LandingView paused={isIntroOpen} />
                </PublicRoute>
              }
            />
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <LogInView />
                </PublicRoute>
              }
            />
            <Route path="/sign-up" element={<SignUpView />} />
            <Route
              path="/*"
              element={
                <PrivateRoute>
                  <ProtectedRoutes />
                </PrivateRoute>
              }
            />
          </Routes>
        </Suspense>
      </div>
    </ThemeColorProvider>
  );
}

export default App;
