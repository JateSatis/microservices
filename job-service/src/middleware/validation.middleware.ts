import { body, query, validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";

const employmentTypes = [
  "full_time",
  "part_time",
  "remote",
  "internship",
] as const;

export const validateJobCreate = [
  body("title").isString().notEmpty().withMessage("Название обязательно"),
  body("description").isString().notEmpty().withMessage("Описание обязательно"),
  body("requirements").isArray().withMessage("Требования должны быть массивом"),
  body("requirements.*").isString().withMessage("Каждое требование — строка"),
  body("salary")
    .isInt({ min: 0 })
    .withMessage("Зарплата — неотрицательное число"),
  body("currency").isString().optional().default("RUB"),
  body("location").isString().notEmpty().withMessage("Город обязателен"),
  body("employment_type")
    .isIn(employmentTypes)
    .withMessage(`Тип занятости: ${employmentTypes.join(", ")}`),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    return next();
  },
];

export const validateJobSearch = [
  query("query").optional().isString(),
  query("location").optional().isString(),
  query("employment_type").optional().isIn(employmentTypes),
  query("salary_from").optional().isInt({ min: 0 }),
  query("salary_to").optional().isInt({ min: 0 }),
  query("page").optional().isInt({ min: 1 }).toInt().default(1),
  query("limit").optional().isInt({ min: 1, max: 100 }).toInt().default(10),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    return next();
  },
];
