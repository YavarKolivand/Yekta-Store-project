"use client";

import { logoutUser } from "@/actions/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction, useState } from "react";
import { HiOutlineLogout, HiOutlineMail, HiOutlineUser } from "react-icons/hi";
import { LiaUserCircle } from "react-icons/lia";
import { toast } from "react-toastify";

interface ProfileModalType {
  user: {
    id: string;
    email?: string;
    fullName: string;
  };
  setShowProfile: Dispatch<SetStateAction<boolean>>;
}

function ProfileModal({ user, setShowProfile }: ProfileModalType) {
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    setIsPending(true);

    try {
      const result = await logoutUser();

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      setShowProfile(false);
      toast.success(result.message);

      router.replace("/");
      router.refresh();
    } catch {
      toast.error("خطایی هنگام خروج رخ داد.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="absolute left-0 top-full z-70 mt-3 w-72 rounded-xl border border-slate-200 bg-white shadow-lg">
      <div className="absolute -top-2 left-4 h-4 w-4 rotate-45 border-l border-t border-slate-200 bg-white" />

      <div className="relative flex items-center gap-3 border-b border-slate-100 p-4">
        <LiaUserCircle className="shrink-0 text-4xl text-sky-600" />

        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-800">
            {user.fullName}
          </p>
          <p className="truncate text-xs text-slate-500">{user.email}</p>
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <HiOutlineUser className="text-lg text-sky-600" />
          <span>{user.fullName}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-600">
          <HiOutlineMail className="shrink-0 text-lg text-sky-600" />
          <span className="break-all">{user.email}</span>
        </div>

        <div className="border-t border-slate-100 pt-3">
          <Link
            href="/profile"
            onClick={() => setShowProfile(false)}
            className="block rounded-lg bg-sky-600 px-3 py-2 text-center text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            مشاهده پروفایل
          </Link>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          disabled={isPending}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-100 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50 disabled:opacity-50"
        >
          <HiOutlineLogout className="text-lg" />
          {isPending ? "در حال خروج..." : "خروج از حساب کاربری"}
        </button>
      </div>
    </div>
  );
}

export default ProfileModal;
