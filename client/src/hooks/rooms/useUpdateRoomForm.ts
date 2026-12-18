import { useEffect, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { updateRoom } from "../../api/room";
import type { Room } from "../../types/room";
import {
  emptyUpdateRoomFormErrors,
  emptyUpdateRoomFormValues,
  updateRoomToFormValues,
  validateUpdateRoomForm,
} from "../../forms/rooms/updateRoomFormValidation";
import type {
  UpdateRoomFormErrors,
  UpdateRoomFormValues,
} from "../../forms/rooms/updateRoomFormValidation";

export function useUpdateRoomForm(room: Room | null) {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const [values, setValues] = useState<UpdateRoomFormValues>(
    emptyUpdateRoomFormValues,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [validationErrors, setValidationErrors] =
    useState<UpdateRoomFormErrors>(emptyUpdateRoomFormErrors);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  function loadFormValuesFromRoom() {
    if (room === null) {
      setValues(emptyUpdateRoomFormValues());
      setValidationErrors(emptyUpdateRoomFormErrors());
      setError(null);
      setSuccess(false);
      return;
    }

    setValues(updateRoomToFormValues(room));
    setValidationErrors(emptyUpdateRoomFormErrors());
    setError(null);
    setSuccess(false);
  }

  function loadFormValuesWhenRoomChanges() {
    loadFormValuesFromRoom();
  }

  function handleFormChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;

    function updateFormValues(
      previousValues: UpdateRoomFormValues,
    ): UpdateRoomFormValues {
      return {
        ...previousValues,
        [name]: value,
      };
    }

    setValues(updateFormValues);
  }

  async function submitRoomUpdate(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (room === null) {
      return;
    }

    setError(null);
    setSuccess(false);

    // FORM
    const validation = validateUpdateRoomForm(values);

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

      const updatedRoom = await updateRoom(
        room.id,
        {
          name: validation.values.name,
          description: validation.values.description || null,
          capacity: Number(validation.values.capacity),
          location: validation.values.location,
          is_active: validation.values.is_active === "true",
        },
        accessToken,
      );

      setValues(updateRoomToFormValues(updatedRoom));
      setValidationErrors(emptyUpdateRoomFormErrors());
      setSuccess(true);
    } catch (caughtError) {
      const errorMessage =
        caughtError instanceof Error
          ? caughtError.message
          : "No se pudo actualizar la habitación";

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // EFECTOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  useEffect(loadFormValuesWhenRoomChanges, [room]);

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
    handleSubmit: submitRoomUpdate,
  };
}
