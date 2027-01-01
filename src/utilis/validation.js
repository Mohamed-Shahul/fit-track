const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const isEmail = (value) => EMAIL_REGEX.test(value);
export const isPassword = (value) => value.length >= 8;
export const isMobileNo = (value) => value.length >= 10;
