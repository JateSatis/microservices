import { Request, Response } from "express";
import { unsubscribe, subscribe, sendMail } from "../services/mailing.service";

export const unsubscribeHandler = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { email, categories } = req.body;

    const result = await unsubscribe(
      user.id,
      email,
      categories,
      req.headers.authorization!.split(" ")[1]
    );

    return res.json({
      email: result.email,
      subscribed: result.active,
      categories: result.categories,
      message: "You have successfully unsubscribed from mailing list",
    });
  } catch (error: any) {
    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({ error: "Пользователь не найден" });
    }
    return res.status(500).json({ error: "Ошибка при отписке" });
  }
};

export const subscribeHandler = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { email, categories } = req.body;

    const result = await subscribe(
      user.id,
      email,
      categories,
      req.headers.authorization!.split(" ")[1]
    );

    return res.json({
      email: result.email,
      subscribed: result.active,
      categories: result.categories,
      message: "You have successfully subscribed to mailing list",
    });
  } catch (error: any) {
    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({ error: "Пользователь не найден" });
    }
    if (error.message === "ALREADY_SUBSCRIBED") {
      return res
        .status(409)
        .json({ error: "Вы уже подписаны на эти рассылки" });
    }
    return res.status(500).json({ error: "Ошибка при подписке" });
  }
};

export const sendMailHandler = async (req: Request, res: Response) => {
  try {
    const { to, subject, template_id, variables } = req.body;
    const result = await sendMail(to, subject, template_id, variables);
    return res.status(202).json(result);
  } catch (error: any) {
    // В реальности: проверка шаблона, rate limit и т.д.
    if (error.message === "TEMPLATE_NOT_FOUND") {
      return res.status(404).json({ error: "Шаблон письма не найден" });
    }
    return res
      .status(500)
      .json({ error: "Ошибка при постановке письма в очередь" });
  }
};
