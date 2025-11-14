import { body, validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";

const VALID_CATEGORIES = ["vacancies", "news", "events", "digest"] as const;

export const validateSubscription = [
  body("email").isEmail().withMessage("Некорректный email"),
  body("categories")
    .isArray({ min: 1 })
    .withMessage("Должен быть хотя бы один тип рассылки"),
  body("categories.*")
    .isIn(VALID_CATEGORIES)
    .withMessage(`Категория должна быть: ${VALID_CATEGORIES.join(", ")}`),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    return next();
  },
];

export const validateSendMail = [
  body("to").isEmail().withMessage("Некорректный email получателя"),
  body("subject").isString().notEmpty().isLength({ max: 200 }),
  body("template_id").isString().optional(),
  body("variables").isObject().optional(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    return next();
  },
];
