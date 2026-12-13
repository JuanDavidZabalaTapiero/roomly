import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { createRoom } from "../../api/room";

type FormErrors = {
  name?: string;
  capacity?: string;
  location?: string;
};

type CreateRoomFormValues = {
  name: string;
  description: string;
  capacity: string;
  location: string;
};

const emptyValues: CreateRoomFormValues = {
  name: "",
  description: "",
  capacity: "",
  location: "",
};

export function useCreateRoomForm() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const [formData, setFormData] = useState<CreateRoomFormValues>(emptyValues);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState<FormErrors>({});

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  function handleFormChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    setFormData(function updateFormData(previousFormData) {
      return {
        ...previousFormData,
        [name]: value,
      };
    });
  }

  function validateForm() {
    const errors: FormErrors = {};
    const capacity = Number(formData.capacity);

    if (!formData.name.trim()) {
      errors.name = "El nombre es obligatorio.";
    }

    if (!formData.capacity.trim()) {
      errors.capacity = "La capacidad es obligatoria.";
    } else if (!Number.isInteger(capacity) || capacity <= 0) {
      errors.capacity = "Ingresa una capacidad entera mayor que cero.";
    }

    if (!formData.location.trim()) {
      errors.location = "La ubicación es obligatoria.";
    }

    setValidationErrors(errors);

    return Object.keys(errors).length === 0;
  }

  async function submitCreateRoomForm(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(false);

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

      await createRoom(
        {
          name: formData.name.trim(),
          description: formData.description.trim() || null,
          capacity: Number(formData.capacity),
          location: formData.location.trim(),
        },
        accessToken,
      );

      setSuccess(true);
      setFormData(emptyValues);
      setValidationErrors({});
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "No se pudo registrar la habitación";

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
    handleSubmit: submitCreateRoomForm,
  };
}
