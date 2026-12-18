// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// TYPES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export type LoginFormValues = {
  email: string;
  password: string;
};

export type LoginFormErrors = {
  email: string[];
  password: string[];
};

type LoginFormValidationResult = {
  values: LoginFormValues;
  errors: LoginFormErrors;
  isValid: boolean;
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CONSTANTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const EMAIL_MIN_LENGTH = 5;
const EMAIL_MAX_LENGTH = 255;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FUNCIONES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function emptyLoginFormValues(): LoginFormValues {
  return {
    email: "",
    password: "",
  };
}

export function emptyLoginFormErrors(): LoginFormErrors {
  return {
    email: [],
    password: [],
  };
}

function normalizeLoginFormValues(formData: LoginFormValues): LoginFormValues {
  return {
    email: formData.email.trim(),
    // No modificar la contraseña: los espacios podrían ser intencionales.
    password: formData.password,
  };
}

export function validateLoginForm(
  formData: LoginFormValues,
): LoginFormValidationResult {
  const values = normalizeLoginFormValues(formData);
  const errors = emptyLoginFormErrors();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.email) {
    errors.email.push("El email es obligatorio.");
  } else {
    if (values.email.length < EMAIL_MIN_LENGTH) {
      errors.email.push(
        `El email debe tener al menos ${EMAIL_MIN_LENGTH} caracteres.`,
      );
    }

    if (values.email.length > EMAIL_MAX_LENGTH) {
      errors.email.push(
        `El email no puede superar los ${EMAIL_MAX_LENGTH} caracteres.`,
      );
    }

    if (!emailPattern.test(values.email)) {
      errors.email.push("Ingresa un correo electrónico válido.");
    }
  }

  if (!values.password) {
    errors.password.push("La contraseña es obligatoria.");
  }

  const isValid = Object.values(errors).every(
    (fieldErrors) => fieldErrors.length === 0,
  );

  return {
    values,
    errors,
    isValid,
  };
}
