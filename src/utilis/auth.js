import { clearUser } from "../services/user-service";
import { clearTodaySplit } from "./workout";

export const isAuthenticated = () => {
  return localStorage.getItem("isAuthenticated") === "true";
};

export const login = ({ name, email }) => {
  localStorage.setItem("USER_NAME", name || "");
  localStorage.setItem("USER_EMAIL", email);
  localStorage.setItem("isAuthenticated", "true");
};

export const logout = () => {
  ["isAuthenticated", "USER_NAME", "USER_EMAIL"].forEach((key) =>
    localStorage.removeItem(key)
  );
  clearTodaySplit();
  clearUser();
};
