export const swaggerDocument = {
  openapi: "3.0.3",

  info: {
    title: "YoguMarket API",
    version: "1.0.0",
    description:
      "Documentación de la API REST de YoguMarket, plataforma de gestión de pedidos de yogures.",
  },

  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor local de desarrollo",
    },
  ],

  tags: [
    {
      name: "Health",
      description: "Comprobación del estado de la API",
    },
    {
      name: "Roles",
      description: "Consulta de roles disponibles",
    },
    {
      name: "Authentication",
      description: "Operaciones de autenticación y registro",
    },
  ],

  paths: {
    "/health": {
      get: {
        tags: ["Health"],
        summary: "Comprobar el estado de la API",
        responses: {
          "200": {
            description: "La API está funcionando correctamente",
          },
        },
      },
    },

    "/api/roles": {
      get: {
        tags: ["Roles"],
        summary: "Obtener los roles disponibles",
        responses: {
          "200": {
            description: "Lista de roles obtenida correctamente",
          },
        },
      },
    },

    "/api/auth/register": {
      post: {
        tags: ["Authentication"],
        summary: "Registrar un nuevo usuario",
        description:
          "Registra un usuario con rol CLIENT. La respuesta es genérica para evitar revelar si un correo ya está registrado.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/RegisterRequest",
              },
              example: {
                firstName: "Ana",
                lastName: "Pérez",
                email: "ana@example.com",
                phone: "+584121234567",
                password: "PasswordSeguro123",
              },
            },
          },
        },
        responses: {
          "202": {
            description:
              "Solicitud aceptada. Se enviarán instrucciones si los datos son válidos.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/RegistrationResponse",
                },
              },
            },
          },
          "400": {
            description: "Los datos proporcionados no cumplen la validación",
          },
          "500": {
            description: "Error interno del servidor",
          },
        },
      },
    },
  },

  components: {
    schemas: {
      RegisterRequest: {
        type: "object",
        additionalProperties: false,
        required: ["firstName", "lastName", "email", "phone", "password"],
        properties: {
          firstName: {
            type: "string",
            maxLength: 100,
            example: "Ana",
          },
          lastName: {
            type: "string",
            maxLength: 100,
            example: "Pérez",
          },
          email: {
            type: "string",
            format: "email",
            maxLength: 255,
            example: "ana@example.com",
          },
          phone: {
            type: "string",
            maxLength: 30,
            example: "+584121234567",
          },
          password: {
            type: "string",
            minLength: 12,
            description:
              "Contraseña de al menos 12 caracteres y máximo 72 bytes UTF-8. El límite de bytes se valida en el backend.",
            example: "PasswordSeguro123",
            "x-maxUtf8Bytes": 72,
          },
        },
      },

      RegistrationResponse: {
        type: "object",
        required: ["success", "message"],
        properties: {
          success: {
            type: "boolean",
            example: true,
          },
          message: {
            type: "string",
            example:
              "Si los datos proporcionados son válidos, recibirás instrucciones para continuar con el registro.",
          },
        },
      },
    },
  },
} as const;
