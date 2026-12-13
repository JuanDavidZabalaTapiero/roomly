import { useEffect, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { updateUser } from "../../api/user";
import type { User } from "../../types/user";

type FormErrors = {
  name?: string;
  email?: string;
};

type UserFormValues = {
  name: string;
  email: string;
  role: User["role"];
};

const emptyValues: UserFormValues = {
  name: "",
  email: "",
  role: "user",
};

export function useUpdateUserForm(user: User | null) {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const [values, setValues] = useState<UserFormValues>(emptyValues);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState<FormErrors>({});

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  function loadFormValuesFromUser() {
    if (user === null) {
      setValues(emptyValues);
      return;
    }

    setValues({
      name: user.name,
      email: user.email,
      role: user.role,
    });

    setError(null);
    setSuccess(false);
  }

  function handleFormChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;

    setValues(function updateFormValues(currentValues) {
      const updatedValues: UserFormValues = {
        ...currentValues,
        [name]: value,
      };

      return updatedValues;
    });

    setError(null);
    setSuccess(false);
  }

  function validateForm() {
    const errors: FormErrors = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      errors.name = "El nombre es obligatorio.";
    }

    if (!email) {
      errors.email = "El email es obligatorio.";
    } else if (!emailPattern.test(email)) {
      errors.email = "Ingresa un correo electrónico válido.";
    }

    setValidationErrors(errors);

    return Object.keys(errors).length === 0;
  }

  async function submitUserUpdate(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (user === null) {
      return;
    }

    setError(null);
    setSuccess(false);

    // VALIDAR FORM
    const isFormValid = validateForm();

    if (!isFormValid) {
      return;
    }

    setLoading(true);

    try {
      // ACCESS TOKEN
      const accessToken = sessionStorage.getItem("access_token");

      if (!accessToken) {
        throw new Error("No hay una sesión activa");
      }

      const updatedUser = await updateUser(user.id, values, accessToken);

      setValues({
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      });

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

  function loadFormValuesWhenUserChanges() {
    loadFormValuesFromUser();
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
