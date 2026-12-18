import { useEffect, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { updateUser } from "../../api/user";
import type { User } from "../../types/user";
import {
  emptyUpdateUserFormErrors,
  emptyUpdateUserFormValues,
  validateUpdateUserForm,
} from "../../forms/users/updateUserFormValidation";
import type {
  UpdateUserFormErrors,
  UpdateUserFormValues,
} from "../../forms/users/updateUserFormValidation";

export function useUpdateUserForm(user: User | null) {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const [values, setValues] = useState<UpdateUserFormValues>(
    emptyUpdateUserFormValues,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [validationErrors, setValidationErrors] =
    useState<UpdateUserFormErrors>(emptyUpdateUserFormErrors);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  function loadFormValuesFromUser() {
    if (user === null) {
      setValues(emptyUpdateUserFormValues());
      setValidationErrors(emptyUpdateUserFormErrors());
      setError(null);
      setSuccess(false);
      return;
    }

    setValues({
      name: user.name,
      email: user.email,
      role: user.role,
    });

    setValidationErrors(emptyUpdateUserFormErrors());
    setError(null);
    setSuccess(false);
  }

  function loadFormValuesWhenUserChanges() {
    loadFormValuesFromUser();
  }

  function handleFormChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;

    function updateFormValues(
      previousValues: UpdateUserFormValues,
    ): UpdateUserFormValues {
      switch (name) {
        case "name":
          return {
            ...previousValues,
            name: value,
          };
        case "email":
          return {
            ...previousValues,
            email: value,
          };
        case "role":
          if (value === "user" || value === "admin") {
            return {
              ...previousValues,
              role: value,
            };
          }

          return previousValues;
      }

      return previousValues;
    }

    setValues(updateFormValues);
  }

  async function submitUserUpdate(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (user === null) {
      return;
    }

    setError(null);
    setSuccess(false);

    // FORM
    const validation = validateUpdateUserForm(values);

    setValues(validation.values);
    setValidationErrors(validation.errors);

    if (!validation.isValid) {
      return;
    }

    setLoading(true);

    try {
      // ACCESS TOKEN
      const accessToken = sessionStorage.getItem("access_token");

      if (!accessToken) {
        throw new Error("No hay una sesión activa");
      }

      const updatedUser = await updateUser(
        user.id,
        validation.values,
        accessToken,
      );

      setValues({
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      });
      setValidationErrors(emptyUpdateUserFormErrors());
      setSuccess(true);
    } catch (caughtError) {
      const errorMessage =
        caughtError instanceof Error
          ? caughtError.message
          : "No se pudo actualizar el usuario";

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // EFECTOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  useEffect(loadFormValuesWhenUserChanges, [user]);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // VALORES QUE UTILIZA EL COMPONENTE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  return {
    values,
    loading,
    error,
    success,
    validationErrors,
    handleChange: handleFormChange,
    handleSubmit: submitUserUpdate,
  };
}
