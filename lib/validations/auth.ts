import { z } from "zod";

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(3, "نام و نام خانوادگی باید حداقل ۳ کاراکتر باشد")
      .max(80, "نام بیش از حد طولانی است"),

    email: z
      .string()
      .trim()
      .email("ایمیل وارد شده معتبر نیست")
      .transform((value) => value.toLowerCase()),

    password: z
      .string()
      .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد")
      .max(72, "رمز عبور بیش از حد طولانی است"),

    confirmPassword: z.string(),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      message: "رمز عبور و تکرار آن یکسان نیستند",
      path: ["confirmPassword"],
    }
  );

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("ایمیل وارد شده معتبر نیست")
    .transform((value) => value.toLowerCase()),

  password: z
    .string()
    .min(1, "رمز عبور را وارد کنید"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;