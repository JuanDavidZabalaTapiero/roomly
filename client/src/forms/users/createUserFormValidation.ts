// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// TYPES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export type CreateUserFormValues = {
  name: string;
  email: string;
  password: string;
};

export type CreateUserFormErrors = {
  name: string[];
  email: string[];
  password: string[];
};

type CreateUserFormValidationResult = {
  values: CreateUserFormValues;
  errors: CreateUserFormErrors;
  isValid: boolean;
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CONSTANTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 100;
const EMAIL_MIN_LENGTH = 5;
const EMAIL_MAX_LENGTH = 255;
const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_LENGTH = 128;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FUNCIONES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function emptyCreateUserFormValues(): CreateUserFormValues {
  return {
    name: "",
    email: "",
    password: "",
  };
}

export function emptyCreateUserFormErrors(): CreateUserFormErrors {
  return {
    name: [],
    email: [],
    password: [],
  };
}

function normalizeCreateUserFormValues(
  formData: CreateUserFormValues,
): CreateUserFormValues {
  return {
    name: formData.name.trim(),
    email: formData.email.trim(),
    password: formData.password,
  };
}

export function validateCreateUserForm(
  formData: CreateUserFormValues,
): CreateUserFormValidationResult {
  const values = normalizeCreateUserFormValues(formData);
  const errors = emptyCreateUserFormErrors();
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

  if (!values.password) {
    errors.password.push("La contraseña es obligatoria.");
  } else {
    if (values.password.length < PASSWORD_MIN_LENGTH) {
      errors.password.push(
        `La contraseña debe tener al menos ${PASSWORD_MIN_LENGTH} caracteres.`,
      );
    }

    if (values.password.length > PASSWORD_MAX_LENGTH) {
      errors.password.push(
        `La contraseña no puede superar los ${PASSWORD_MAX_LENGTH} caracteres.`,
      );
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
