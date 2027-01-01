import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../services/user-service";
import { isEmail, isMobileNo, isPassword } from "../../utilis/validation";

const RULES = {
  name: (value) => (value.trim() ? "" : "Enter your name."),
  mobileNo: (value) =>
    isMobileNo(value) ? "" : "Enter at least 10 digits.",
  email: (value) =>
    isEmail(value.trim()) ? "" : "Enter a valid email address.",
  password: (value) => (isPassword(value) ? "" : "Use at least 8 characters."),
};

const useSignUp = () => {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({
    name: "",
    mobileNo: "",
    email: "",
    password: "",
  });
  const [touched, setTouched] = useState({});
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setErrorMsg("");
    setUserDetails((prev) => ({
      ...prev,
      [name]: name === "mobileNo" ? value.replace(/\D/g, "") : value,
    }));
  };

  const handleOnBlur = (e) => {
    const { name, value } = e.target;
    // Leaving an empty field alone is not a mistake yet.
    if (value) setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const fieldError = (name) =>
    touched[name] ? RULES[name](userDetails[name]) : "";

  const handleSignUp = async () => {
    if (isLoading) return;
    setTouched({ name: true, mobileNo: true, email: true, password: true });
    if (Object.keys(RULES).some((name) => RULES[name](userDetails[name]))) {
      return;
    }
    setErrorMsg("");
    setIsLoading(true);
    try {
      const created = await registerUser({
        ...userDetails,
        name: userDetails.name.trim(),
        email: userDetails.email.trim(),
      });
      if (created) {
        navigate("/login");
        return;
      }
      setErrorMsg("An account with this email already exists.");
    } catch (error) {
      console.error("Error signing up:", error);
      setErrorMsg("Could not create your account right now. Please try again.");
    }
    setIsLoading(false);
  };

  return {
    userDetails,
    handleOnChange,
    handleOnBlur,
    fieldError,
    handleSignUp,
    errorMsg,
    isLoading,
  };
};

export default useSignUp;
