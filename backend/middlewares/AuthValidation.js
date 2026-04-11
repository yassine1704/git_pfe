import Joi from "joi";

// Validation for user registration
export const registerValidation = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    telephone: Joi.string()
      .pattern(/^[0-9]{8}$/)
      .required()
      .messages({
        "string.pattern.base": "Le numéro de téléphone doit contenir exactement 8 chiffres",
        "any.required": "Le numéro de téléphone est requis",
      }),
    role: Joi.string().valid("joueur", "admin", "super admin").optional(),
  });

  return schema.validate(data);
};

// Validation for login
export const loginValidation = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  });

  return schema.validate(data);
};