import { useState, type ChangeEvent, type FormEvent } from "react";
import type { RegisterRequest } from "../../types/auth.types";
import {
  validateRegisterForm,
  type RegisterErrors,
} from "../../services/auth-validation.service";

function RegisterForm() {
  const [formData, setFormData] = useState<RegisterRequest>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
  });
  const [errors, setErrors] = useState<RegisterErrors>({});

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: undefined,
    }));
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    //función de validar y enviar el form
    event.preventDefault();
    const validationErrors = validateRegisterForm(formData);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }
  };
  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="firstName">Nombre</label>
        <input
          type="text"
          id="firstName"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          placeholder="Ingresa tu nombre"
          autoComplete="given-name"
          required
          maxLength={100}
        />
      </div>
      {errors.firstName && <p role="alert">{errors.firstName}</p>}

      <div>
        <label htmlFor="lastName">Apellido</label>
        <input
          type="text"
          id="lastName"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          placeholder="Ingresa tu apellido"
          autoComplete="family-name"
          required
          maxLength={100}
        />
      </div>
      {errors.lastName && <p role="alert">{errors.lastName}</p>}

      <div>
        <label htmlFor="email">Correo electrónico</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="ejemplo@correo.com"
          autoComplete="email"
          required
          maxLength={255}
        />
      </div>
      {errors.email && <p role="alert">{errors.email}</p>}

      <div>
        <label htmlFor="phone">Teléfono</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Ingresa tu teléfono"
          autoComplete="tel"
          required
          maxLength={30}
        />
      </div>
      {errors.phone && <p role="alert">{errors.phone}</p>}

      <div>
        <label htmlFor="password">Contraseña</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Crea una contraseña"
          autoComplete="new-password"
          minLength={12}
          required
        />
      </div>
      {errors.password && <p role="alert">{errors.password}</p>}

      <button type="submit">Crear cuenta</button>
    </form>
  );
}

export default RegisterForm;
