import type { Request, Response } from "express";

import { registerUser } from "../services/auth.service.js";
import type { RegisterInput } from "../schemas/auth.schema.js";

export async function registerController(
  req: Request,
  res: Response,
): Promise<void> {
  const input = req.body as RegisterInput;

  await registerUser(input);

  res.status(202).json({
    success: true,
    message:
      "Si los datos proporcionados son válidos, recibirás instrucciones para continuar con el registro.",
  });
}
