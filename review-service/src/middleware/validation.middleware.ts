import { body, validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";

export const validateReviewCreate = [
  body("job_id").isString().notEmpty(),
  body("rating").isInt({ min: 1, max: 5 }).withMessage("Оценка от 1 до 5"),
  body("comment").isString().notEmpty().isLength({ max: 1000 }),
  body("is_anonymous").isBoolean().optional({ nullable: true }).default(false),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    return next();
  },
];

export const validateReviewUpdate = [
  body("rating").isInt({ min: 1, max: 5 }).optional(),
  body("comment").isString().optional().isLength({ max: 1000 }),
  body("is_anonymous").isBoolean().optional(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    return next();
  },
];
