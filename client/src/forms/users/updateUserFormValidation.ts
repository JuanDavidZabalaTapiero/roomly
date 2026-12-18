import type { User } from "../../types/user";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// TYPES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export type UpdateUserFormValues = {
  name: string;
  email: string;
  role: User["role"];
};

export type UpdateUserFormErrors = {
  name: string[];
  email: string[];
  role: string[];
};

type UpdateUserFormValidationResult = {
  values: UpdateUserFormValues;
  errors: UpdateUserFormErrors;
  isValid: boolean;
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CONSTANTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 100;
const EMAIL_MIN_LENGTH = 5;
const EMAIL_MAX_LENGTH = 255;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FUNCIONES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function emptyUpdateUserFormValues(): UpdateUserFormValues {
  return {
    name: "",
    email: "",
    role: "user",
  };
}

export function emptyUpdateUserFormErrors(): UpdateUserFormErrors {
  return {
    name: [],
    email: [],
    role: [],
  };
}

function normalizeUpdateUserFormValues(
  formData: UpdateUserFormValues,
): UpdateUserFormValues {
  return {
    name: formData.name.trim(),
    email: formData.email.trim(),
    role: formData.role,
  };
}

export function validateUpdateUserForm(
  formData: UpdateUserFormValues,
): UpdateUserFormValidationResult {
  const values = normalizeUpdateUserFormValues(formData);
  const errors = emptyUpdateUserFormErrors();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.name) {
    errors.name.push("El nombre es obligatorio.");
  } else {
    if (values.name.length < NAME_MIN_LENGTH) {
      errors.name.push(
        `El nombre debe tener al menos ${NAME_MIN_LENGTH} caracteres.`,
      );
    }

    if (values.name.length > NAME_MAX_LENGTH) {
      errors.name.push(
        `El nombre no puede superar los ${NAME_MAX_LENGTH} caracteres.`,
      );
    }
  }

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

  const isValid = Object.values(errors).every(
    (fieldErrors) => fieldErrors.length === 0,
  );

  return {
    values,
    errors,
    isValid,
  };
}
