import type { Room } from "../../types/room";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// TYPES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export type UpdateRoomFormValues = {
  name: string;
  description: string;
  capacity: string;
  location: string;
  is_active: string;
};

export type UpdateRoomFormErrors = {
  name: string[];
  description: string[];
  capacity: string[];
  location: string[];
  is_active: string[];
};

type UpdateRoomFormValidationResult = {
  values: UpdateRoomFormValues;
  errors: UpdateRoomFormErrors;
  isValid: boolean;
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CONSTANTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 100;
const LOCATION_MIN_LENGTH = 2;
const LOCATION_MAX_LENGTH = 100;
const CAPACITY_MIN_VALUE = 1;
const CAPACITY_MAX_VALUE = 2_147_483_647;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FUNCIONES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function emptyUpdateRoomFormValues(): UpdateRoomFormValues {
  return {
    name: "",
    description: "",
    capacity: "",
    location: "",
    is_active: "true",
  };
}

export function emptyUpdateRoomFormErrors(): UpdateRoomFormErrors {
  return {
    name: [],
    description: [],
    capacity: [],
    location: [],
    is_active: [],
  };
}

export function updateRoomToFormValues(room: Room): UpdateRoomFormValues {
  return {
    name: room.name,
    description: room.description ?? "",
    capacity: String(room.capacity),
    location: room.location,
    is_active: String(room.is_active),
  };
}

function normalizeUpdateRoomFormValues(
  formData: UpdateRoomFormValues,
): UpdateRoomFormValues {
  return {
    name: formData.name.trim(),
    description: formData.description.trim(),
    capacity: formData.capacity.trim(),
    location: formData.location.trim(),
    is_active: formData.is_active.trim(),
  };
}

export function validateUpdateRoomForm(
  formData: UpdateRoomFormValues,
): UpdateRoomFormValidationResult {
  const values = normalizeUpdateRoomFormValues(formData);
  const errors = emptyUpdateRoomFormErrors();
  const capacity = Number(values.capacity);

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

  if (!values.capacity) {
    errors.capacity.push("La capacidad es obligatoria.");
  } else {
    if (!Number.isInteger(capacity)) {
      errors.capacity.push("La capacidad debe ser un número entero.");
    }

    if (capacity < CAPACITY_MIN_VALUE) {
      errors.capacity.push(
        `La capacidad debe ser al menos ${CAPACITY_MIN_VALUE}.`,
      );
    }

    if (capacity > CAPACITY_MAX_VALUE) {
      errors.capacity.push(
        `La capacidad no puede superar ${CAPACITY_MAX_VALUE}.`,
      );
    }
  }

  if (!values.location) {
    errors.location.push("La ubicación es obligatoria.");
  } else {
    if (values.location.length < LOCATION_MIN_LENGTH) {
      errors.location.push(
        `La ubicación debe tener al menos ${LOCATION_MIN_LENGTH} caracteres.`,
      );
    }

    if (values.location.length > LOCATION_MAX_LENGTH) {
      errors.location.push(
        `La ubicación no puede superar los ${LOCATION_MAX_LENGTH} caracteres.`,
      );
    }
  }

  if (values.is_active !== "true" && values.is_active !== "false") {
    errors.is_active.push("Selecciona un estado válido.");
  }

  const isValid = Object.values(errors).every(
    function hasNoErrors(fieldErrors) {
      return fieldErrors.length === 0;
    },
  );

  return {
    values,
    errors,
    isValid,
  };
}
