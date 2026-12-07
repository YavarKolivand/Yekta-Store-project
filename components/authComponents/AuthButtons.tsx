import Link from "next/link";
import { HiOutlineUser } from "react-icons/hi";

interface AuthButtonsType{
  className?: string;
  onNavigate?: () => void;
}

function AuthButtons({className,onNavigate}: AuthButtonsType) {
  return (
    <div className={`items-center ${className} border border-gray-400 rounded-xl`}>
      <Link
        href="/auth/login"
        onClick={onNavigate}
        className="flex flex-1 items-center w-1/2 rounded-r-xl justify-center gap-1.5 whitespace-nowrap px-2 py-1.5 text-sm text-indigo-600 transition hover:bg-indigo-500/10"
      >
        <HiOutlineUser className="text-lg" />
        ورود
      </Link>
      <Link
        href="/auth/register"
        onClick={onNavigate}
        className="flex flex-1 items-center w-1/2 rounded-l-xl justify-center whitespace-nowrap bg-indigo-600 px-2 py-1.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700"
      >
        ثبت‌نام
      </Link>
    </div>
  );
}

export default AuthButtons;