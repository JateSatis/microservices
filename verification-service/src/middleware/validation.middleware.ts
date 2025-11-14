import { body, validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";

export const validatePassportSubmission = [
  body("first_name").isString().trim().notEmpty(),
  body("last_name").isString().trim().notEmpty(),
  body("middle_name").isString().optional({ nullable: true }),
  body("series")
    .isString()
    .matches(/^\d{4}$/)
    .withMessage("Серия — 4 цифры"),
  body("number")
    .isString()
    .matches(/^\d{6}$/)
    .withMessage("Номер — 6 цифр"),
  body("issued_by").isString().notEmpty(),
  body("issued_date").isISO8601().toDate(),
  body("citizenship").isString().isLength({ min: 2, max: 3 }).toUpperCase(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    return next();
  },
];
