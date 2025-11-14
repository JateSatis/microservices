import { body, validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";

export const validateApplicationCreate = [
  body("job_id").isString().notEmpty(),
  body("resume_id").isString().notEmpty(),
  body("cover_letter").isString().optional(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    return next();
  },
];

export const validateAcceptApplication = [
  body("comment").isString().optional(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    return next();
  },
];
