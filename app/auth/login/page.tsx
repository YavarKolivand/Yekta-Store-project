import PasswordInput from "@/components/authComponents/PasswordInputIcon";
import Link from "next/link";

const inputClass =
  "w-full px-4 py-2 sm:py-1.5 text-base border border-gray-400 rounded-xl bg-white outline-none transition-[box-shadow,border-color] duration-500 ease-out focus:border-sky-300 focus:shadow-[0_0_14px_2px_rgba(56,189,248,0.55)]";

function Login() {
  return (
    <>
      <section className="flex min-h-dvh w-full justify-center items-center bg-white px-4 py-5">
        <article className="w-full max-w-sm sm:max-w-md bg-linear-to-br from-sky-100 via-sky-50 to-indigo-100 border border-sky-100 rounded-2xl shadow-xl shadow-sky-900/10 flex flex-col gap-6 px-5 sm:px-12 py-7 sm:py-9">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
            ورود به حساب کاربری
          </h1>

          <form action="" className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="text">شماره تلفن یا ایمیل</label>
              <input
                id="text"
                type="text"
                name="identifier"
                placeholder="شماره موبایل یا ایمیل خود را وارد کنید"
                autoComplete="username"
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
            </div>
            <div>
              <button className="w-full sm:w-auto bg-sky-600 text-white py-2 sm:py-1 px-4 text-sm md:text-lg font-bold border-2 border-sky-500 rounded-lg cursor-pointer hover:bg-sky-500 transition">
                ورود
              </button>
            </div>
          </form>

          <p className="flex gap-1 justify-center text-xs text-gray-600">
            حساب کاربری ندارید؟
            <span>
              <Link
                href="/auth/register"
                className="hover:underline text-indigo-500 hover:text-indigo-600"
              >
                ثبت نام کنید
              </Link>
            </span>
          </p>
        </article>
      </section>
    </>
  );
}

export default Login;
