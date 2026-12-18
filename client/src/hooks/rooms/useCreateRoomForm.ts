import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { createRoom } from "../../api/room";
import {
  emptyCreateRoomFormErrors,
  emptyCreateRoomFormValues,
  validateCreateRoomForm,
} from "../../forms/rooms/createRoomFormValidation";
import type {
  CreateRoomFormErrors,
  CreateRoomFormValues,
} from "../../forms/rooms/createRoomFormValidation";

export function useCreateRoomForm() {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const [formData, setFormData] = useState<CreateRoomFormValues>(
    emptyCreateRoomFormValues,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [validationErrors, setValidationErrors] =
    useState<CreateRoomFormErrors>(emptyCreateRoomFormErrors);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  function handleFormChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    function updateFormData(
      previousFormData: CreateRoomFormValues,
    ): CreateRoomFormValues {
      return {
        ...previousFormData,
        [name]: value,
      };
    }

    setFormData(updateFormData);
  }

  async function submitCreateRoomForm(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(false);

    // FORM
    const validation = validateCreateRoomForm(formData);

    setFormData(validation.values);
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

      await createRoom(
        {
          name: validation.values.name,
          description: validation.values.description || null,
          capacity: Number(validation.values.capacity),
          location: validation.values.location,
        },
        accessToken,
      );

      setSuccess(true);
      setFormData(emptyCreateRoomFormValues());
      setValidationErrors(emptyCreateRoomFormErrors());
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
