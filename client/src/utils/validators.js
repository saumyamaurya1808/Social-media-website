// Email validation
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return typeof email === 'string' && emailRegex.test(email.trim());
};

// Password validation
export const isValidPassword = (password) => {
  return typeof password === 'string' && password.length >= 6;
};

// Username validation
export const isValidUsername = (username) => {
  const usernameRegex = /^[a-zA-Z0-9_-]{3,20}$/;
  return typeof username === 'string' && usernameRegex.test(username.trim());
};

// Confirm password validation
export const isPasswordMatch = (password, confirmPassword) => {
  return password === confirmPassword;
};

// Form validation helper
export const validateForm = (formData, schema) => {
  const errors = {};

  Object.keys(schema).forEach((field) => {
    const rule = schema[field];
    const value = formData[field];

    if (typeof rule === 'function') {
      if (!rule(value)) {
        errors[field] = `${field} is invalid`;
      }
    } else if (rule && typeof rule.validate === 'function') {
      if (!rule.validate(value, formData)) {
        errors[field] = rule.message || `${field} is invalid`;
      }
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
 