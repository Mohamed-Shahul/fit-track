import { Button, TextField } from "@mui/material";
import AuthLayout from "../common/auth-layout";
import PasswordField from "../common/password-field";
import useLogIn from "./useLogIn";

const LogInView = () => {
  const { userDetails, handleOnChange, handleLogin, errorMsg, isLoading } =
    useLogIn();

  return (
    <AuthLayout
      title="Log in"
      error={errorMsg}
      onSubmit={handleLogin}
      footerText="New here?"
      footerLink={{ to: "/sign-up", label: "Create an account" }}
    >
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        value={userDetails.email}
        onChange={handleOnChange}
      />
      <PasswordField
        name="password"
        autoComplete="current-password"
        value={userDetails.password}
        onChange={handleOnChange}
      />
      <Button type="submit" variant="contained" loading={isLoading}>
        Log in
      </Button>
    </AuthLayout>
  );
};

export default LogInView;
