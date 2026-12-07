import PasswordInput from "@/components/authComponents/PasswordInputIcon";
import Link from "next/link";

const inputClass =
  "w-full px-4 py-2 sm:py-1.5 text-base border border-gray-400 rounded-xl bg-white outline-none transition-[box-shadow,border-color] duration-500 ease-out focus:border-sky-300 focus:shadow-[0_0_14px_2px_rgba(56,189,248,0.55)]";

function Register() {
  return (
    <>
      <section className="flex min-h-dvh w-full justify-center items-center bg-white px-4 py-5">
        <article className="w-full max-w-sm sm:max-w-md bg-linear-to-br from-sky-100 via-sky-50 to-indigo-100 border border-sky-100 rounded-2xl shadow-xl shadow-sky-900/10 flex flex-col gap-6 px-5 sm:px-12 py-7 sm:py-9">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
            ایجاد حساب کاربری
          </h1>

          <form action="" className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name">نام و نام خانوادگی</label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                placeholder="نام و نام خانوادگی خود را وارد کنید"
                type="text"
                className={inputClass}
              />
              <label htmlFor="number">شماره تلفن</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="شماره موبایل خود را وارد کنید"
                pattern="09[0-9]{9}"
                maxLength={11}
                title="شماره موبایل ۱۱ رقمی که با 09 شروع می‌شود"
                required
                dir="ltr"
                className={`${inputClass} text-right`}
              />
              <label htmlFor="email">ایمیل</label>
              <input
                id="email"
                name="email"
                autoComplete="email"
                placeholder="ایمیل خود را وارد کنید"
                type="email"
                className={inputClass}
              />
              <label htmlFor="password">رمز عبور</label>
              <PasswordInput
                id="password"
                name="password"
                autoComplete="new-password"
                placeholder="رمز عبور را وارد کنید"
                className={inputClass}
              />
              <label htmlFor="confirmPassword">تکرار رمز عبور</label>
              <PasswordInput
                id="confirmPassword"
                name="confirmPassword"
                autoComplete="new-password"
                placeholder="تکرار رمز عبور"
                className={inputClass}
              />
            </div>
            <div>
              <button className="w-full sm:w-auto bg-sky-600 text-white py-2 sm:py-1 px-4 text-sm md:text-lg font-bold border-2 border-sky-500 rounded-lg cursor-pointer hover:bg-sky-500 transition">
                ثبت نام
              </button>
            </div>
          </form>

          <p className="flex gap-1 justify-center text-xs text-gray-600">قبلا ثبت نام کرده اید؟<span><Link href="/auth/login" className="hover:underline text-indigo-500 hover:text-indigo-600">ورود به حساب</Link></span></p>
        </article>
      </section>
    </>
  );
}

export default Register;
