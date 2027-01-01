import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authenticate } from "../../services/user-service";
import { login } from "../../utilis/auth";
import { isEmail, isPassword } from "../../utilis/validation";

const useLogIn = () => {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({ email: "", password: "" });
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setErrorMsg("");
    setUserDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async () => {
    if (isLoading) return;
    const email = userDetails.email.trim();
    if (!isEmail(email) || !isPassword(userDetails.password)) {
      setErrorMsg("Enter your email and a password of at least 8 characters.");
      return;
    }
    setErrorMsg("");
    setIsLoading(true);
    try {
      const user = await authenticate(email, userDetails.password);
      if (user) {
        login(user);
        navigate("/home", { replace: true });
        return;
      }
      setErrorMsg("Email or password is incorrect.");
    } catch (error) {
      console.error("Error logging in:", error);
      setErrorMsg("Could not reach your account right now. Please try again.");
    }
    setIsLoading(false);
  };

  return { userDetails, handleOnChange, handleLogin, errorMsg, isLoading };
};

export default useLogIn;
