import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { createUser } from "../../api/user";
import {
  emptyCreateUserFormErrors,
  emptyCreateUserFormValues,
  validateCreateUserForm,
} from "../../forms/users/createUserFormValidation";
import type {
  CreateUserFormErrors,
  CreateUserFormValues,
} from "../../forms/users/createUserFormValidation";

export function useCreateUserForm() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const [formData, setFormData] = useState<CreateUserFormValues>(
    emptyCreateUserFormValues,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [validationErrors, setValidationErrors] =
    useState<CreateUserFormErrors>(emptyCreateUserFormErrors);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  function handleFormChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    function updateFormData(
      previousFormData: CreateUserFormValues,
    ): CreateUserFormValues {
      return {
        ...previousFormData,
        [name]: value,
      };
    }

    setFormData(updateFormData);
  }

  async function submitCreateUserForm(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(false);

    // FORM
    const validation = validateCreateUserForm(formData);

    setFormData(validation.values);
    setValidationErrors(validation.errors);

    if (!validation.isValid) {
      return;
    }

    setLoading(true);

    try {
      await createUser(validation.values);
      setSuccess(true);
      setFormData(emptyCreateUserFormValues());
      setValidationErrors(emptyCreateUserFormErrors());
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Ocurrió un error al intentar crear el usuario";

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // VALORES QUE UTILIZA EL COMPONENTE
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  return {
    formData,
    loading,
    error,
    success,
    validationErrors,
    handleChange: handleFormChange,
    handleSubmit: submitCreateUserForm,
  };
}
