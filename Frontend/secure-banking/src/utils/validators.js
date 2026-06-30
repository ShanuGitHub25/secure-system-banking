export const validateEmail = (email) => {
  const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validateName = (name) => {
  return name.trim().length >= 2;
};

export const validateRegisterForm = ({
  name,
  email,
  password,
  confirmPassword,
}) => {
  const errors = {};

  if (!validateName(name)) {
    errors.name = "Name must contain at least 2 characters";
  }

  if (!validateEmail(email)) {
    errors.email = "Please enter a valid email";
  }

  if (!validatePassword(password)) {
    errors.password = "Password must be at least 6 characters";
  }

  if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  return errors;
};

export const validateLoginForm = ({
  email,
  password,
}) => {
  const errors = {};

  if (!validateEmail(email)) {
    errors.email =
      "Please enter a valid email";
  }

  if (!password) {
    errors.password =
      "Password is required";
  }

  return errors;
};