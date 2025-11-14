import { body, validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";

export const validateDeviceAction = [
  body("device_id").isString().notEmpty().isLength({ max: 255 }),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    return next();
  },
];

export const validateSendNotification = [
  body("user_id").isString().notEmpty(),
  body("title").isString().notEmpty().isLength({ max: 100 }),
  body("body").isString().notEmpty().isLength({ max: 500 }),
  body("type").isString().optional(),
  body("data").isObject().optional(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });
    return next();
  },
];
