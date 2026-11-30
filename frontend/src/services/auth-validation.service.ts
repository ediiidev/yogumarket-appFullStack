import type { RegisterRequest } from "../types/auth.types";
export type RegisterErrors = Partial<Record<keyof RegisterRequest, string>>;
export function validateRegisterForm(
  formData: RegisterRequest,
): RegisterErrors {
  const errors: RegisterErrors = {};

  const firstName = formData.firstName.trim();
  const lastName = formData.lastName.trim();
  const email = formData.email.trim();
  const phone = formData.phone.trim();

  if (!firstName) {
    errors.firstName = "El nombre es obligatorio.";
  } else if (firstName.length > 100) {
    errors.firstName = "El nombre no puede superar los 100 caracteres.";
  }

  if (!lastName) {
    errors.lastName = "El apellido es obligatorio.";
  } else if (lastName.length > 100) {
    errors.lastName = "El apellido no puede superar los 100 caracteres.";
  }

  if (!email) {
    errors.email = "El correo electrónico es obligatorio.";
  } else if (email.length > 255) {
    errors.email = "El correo no puede superar los 255 caracteres.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Introduce un correo electrónico válido.";
  }

  if (!phone) {
    errors.phone = "El teléfono es obligatorio.";
  } else if (phone.length > 30) {
    errors.phone = "El teléfono no puede superar los 30 caracteres.";
  }

  const passwordError = validatePassword(formData.password);

  if (passwordError) {
    errors.password = passwordError;
  }

  return errors;
}
export function validatePassword(password: string): string | null {
  if (password.length < 12) {
    return "La contraseña debe tener al menos 12 caracteres.";
  }

  const passwordBytes = new TextEncoder().encode(password).length;

  if (passwordBytes > 72) {
    return "La contraseña no debe superar los 72 bytes.";
  }

  return null;
}
