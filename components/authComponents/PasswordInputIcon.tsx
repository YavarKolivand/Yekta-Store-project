"use client";

import { IoEye, IoEyeOff } from "react-icons/io5";

import { useState, type ComponentProps } from "react";

type PasswordInputProps = Omit<ComponentProps<"input">, "type">;

function PasswordInput({ className = "", ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        {...props}
        type={visible ? "text" : "password"}
        className={`${className} pe-12 [&::-ms-reveal]:hidden`}
        required
        minLength={8}
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        aria-label={visible ? "پنهان کردن رمز عبور" : "نمایش رمز عبور"}
        aria-controls={props.id}
        className="absolute inset-y-0 inset-e-1 my-auto flex size-9 cursor-pointer items-center justify-center rounded-lg text-gray-500 transition-colors duration-300 hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      >
        {visible ? <IoEyeOff /> : <IoEye />}
      </button>
    </div>
  );
}

export default PasswordInput;
