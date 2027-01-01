import { Button, TextField } from "@mui/material";
import AuthLayout from "../common/auth-layout";
import PasswordField from "../common/password-field";
import useSignUp from "./useSignUp";

const SignUpView = () => {
  const {
    userDetails,
    handleOnChange,
    handleOnBlur,
    fieldError,
    handleSignUp,
    errorMsg,
    isLoading,
  } = useSignUp();

  const field = (name) => ({
    name,
    value: userDetails[name],
    onChange: handleOnChange,
    onBlur: handleOnBlur,
    error: Boolean(fieldError(name)),
    helperText: fieldError(name),
  });

  return (
    <AuthLayout
      title="Create your account"
      error={errorMsg}
      onSubmit={handleSignUp}
      footerText="Already have an account?"
      footerLink={{ to: "/login", label: "Log in" }}
    >
      <TextField label="Name" autoComplete="name" {...field("name")} />
      <TextField
        label="Mobile number"
        type="tel"
        autoComplete="tel"
        {...field("mobileNo")}
      />
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        {...field("email")}
      />
      <PasswordField autoComplete="new-password" {...field("password")} />
      <Button type="submit" variant="contained" loading={isLoading}>
        Sign up
      </Button>
    </AuthLayout>
  );
};

export default SignUpView;
