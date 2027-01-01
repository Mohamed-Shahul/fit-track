import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme";
import ProtectedRoutes from "./routes/protected-routes";
import PrivateRoute from "./routes/ptivate-routes";
import PageLoader from "./components/common/page-loader";
import { isAuthenticated } from "./utilis/auth";
import { preloadDatabase } from "./services/user-service";

const LogInView = lazy(() => import("./components/log-in/log-in-view"));
const SignUpView = lazy(() => import("./components/sign-up/sign-up-view"));

// Every screen needs the database, so fetch it alongside the screen's own code.
preloadDatabase();

const Landing = () =>
  isAuthenticated() ? <Navigate to="/home" replace /> : <LogInView />;

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Landing />} />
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
    </ThemeProvider>
  );
}

export default App;
