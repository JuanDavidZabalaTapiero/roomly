import { useEffect, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { updateRoom } from "../../api/room";
import type { Room } from "../../types/room";

type FormErrors = {
  name?: string;
  capacity?: string;
  location?: string;
};

type RoomFormValues = {
  name: string;
  description: string;
  capacity: string;
  location: string;
  is_active: string;
};

const emptyValues: RoomFormValues = {
  name: "",
  description: "",
  capacity: "",
  location: "",
  is_active: "true",
};

export function useUpdateRoomForm(room: Room | null) {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ESTADOS
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  const [values, setValues] = useState<RoomFormValues>(emptyValues);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState<FormErrors>({});

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // FUNCIONES
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  function loadFormValuesFromRoom() {
    if (room === null) {
      setValues(emptyValues);
      setValidationErrors({});
      return;
    }

    setValues({
      name: room.name,
      description: room.description ?? "",
      capacity: String(room.capacity),
      location: room.location,
      is_active: String(room.is_active),
    });

    setError(null);
    setSuccess(false);
    setValidationErrors({});
  }

  function handleFormChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;

    setValues(function updateFormValues(currentValues) {
      return {
        ...currentValues,
        [name]: value,
      };
    });

    setError(null);
    setSuccess(false);
  }

  function validateForm() {
    const errors: FormErrors = {};
    const capacity = Number(values.capacity);

    if (!values.name.trim()) {
      errors.name = "El nombre es obligatorio.";
    }

    if (!values.capacity.trim()) {
      errors.capacity = "La capacidad es obligatoria.";
    } else if (!Number.isInteger(capacity) || capacity <= 0) {
      errors.capacity = "Ingresa una capacidad entera mayor que cero.";
    }

    if (!values.location.trim()) {
      errors.location = "La ubicación es obligatoria.";
    }

    setValidationErrors(errors);

    return Object.keys(errors).length === 0;
  }

  async function submitRoomUpdate(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (room === null) {
      return;
    }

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

      const updatedRoom = await updateRoom(
        room.id,
        {
          name: values.name.trim(),
          description: values.description.trim() || null,
          capacity: Number(values.capacity),
          location: values.location.trim(),
          is_active: values.is_active === "true",
        },
        accessToken,
      );

      setValues({
        name: updatedRoom.name,
        description: updatedRoom.description ?? "",
        capacity: String(updatedRoom.capacity),
        location: updatedRoom.location,
        is_active: String(updatedRoom.is_active),
      });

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

  function loadFormValuesWhenRoomChanges() {
    loadFormValuesFromRoom();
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
