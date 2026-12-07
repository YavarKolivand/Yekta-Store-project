
"use client";

import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-sky-500 to-blue-700 text-white shadow-lg shadow-blue-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        isVisible
          ? "visible translate-y-0 opacity-100"
          : "invisible translate-y-5 opacity-0"
      }`}
      aria-label="بازگشت به بالای صفحه"
      title="بازگشت به بالا"
    >
      <FiArrowUp size={22} />
    </button>
  );
}

export default ScrollToTop;
