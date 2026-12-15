"use server";

import { createClient } from "@/lib/supabase/server";
import {
  registerSchema,
  loginSchema,
} from "@/lib/validations/auth";

// REGISTER
export async function registerUser(formData: FormData) {
  const validatedFields = registerSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: validatedFields.error.issues[0]?.message
        ?? "اطلاعات وارد شده معتبر نیست",
    };
  }

  const { fullName, email, password } = validatedFields.data;

  const supabase = await createClient();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (!siteUrl) {
    return {
      success: false,
      message: "تنظیمات آدرس سایت انجام نشده است",
    };
  }

 const { data, error } = await supabase.auth.signUp({
  email,
  password,
  options: {
    data: { full_name: fullName },
  },
});

if (error) {
  return {
    success: false,
    message: "ثبت‌نام انجام نشد.",
  };
}

if (data.session) {
  await supabase.auth.signOut();
}

return {
  success: true,
  message: "ثبت‌نام با موفقیت انجام شد. وارد حساب خود شوید.",
};
}

// LOGIN
export async function loginUser(formData: FormData) {
  const validatedFields = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: validatedFields.error.issues[0]?.message
        ?? "اطلاعات وارد شده معتبر نیست",
    };
  }

  const { email, password } = validatedFields.data;

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return {
      success: false,
      message: "ایمیل یا رمز عبور صحیح نیست.",
    };
  }

  return {
    success: true,
    message: "با موفقیت وارد حساب کاربری شدید.",
  };
}

// LOGOUT
export async function logoutUser() {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    return {
      success: false,
      message: "خروج از حساب کاربری انجام نشد.",
    };
  }

  return {
    success: true,
    message: "با موفقیت از حساب کاربری خارج شدید.",
  };
}
