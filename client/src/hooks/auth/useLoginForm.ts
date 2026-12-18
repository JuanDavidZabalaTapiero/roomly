import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { useNavigate } from "react-router";
import { loginUser } from "../../api/user";
import {
  emptyLoginFormErrors,
  emptyLoginFormValues,
  validateLoginForm,
} from "../../forms/auth/loginFormValidation";
import type {
  LoginFormErrors,
  LoginFormValues,
} from "../../forms/auth/loginFormValidation";

export function useLoginForm() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const [formData, setFormData] =
    useState<LoginFormValues>(emptyLoginFormValues);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] =
    useState<LoginFormErrors>(emptyLoginFormErrors);

  const navigate = useNavigate();

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  function handleFormChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    function updateFormData(
      previousFormData: LoginFormValues,
    ): LoginFormValues {
      return {
        ...previousFormData,
        [name]: value,
      };
    }

    setFormData(updateFormData);
  }

  async function submitLoginForm(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    // FORM
    const validation = validateLoginForm(formData);

    setFormData(validation.values);
    setValidationErrors(validation.errors);

    if (!validation.isValid) {
      return;
    }

    setLoading(true);

    try {
      const response = await loginUser(validation.values);

      sessionStorage.setItem("access_token", response.access_token);
      navigate("/", { replace: true });
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Ocurrió un error al intentar iniciar sesión";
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
    validationErrors,
    handleChange: handleFormChange,
    handleSubmit: submitLoginForm,
  };
}
