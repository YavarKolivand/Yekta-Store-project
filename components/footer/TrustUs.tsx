import { FiCreditCard, FiShield, FiTruck } from "react-icons/fi";

function TrustUs() {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/3 p-5 sm:grid-cols-3">
        <div className="flex items-center justify-center gap-3">
          <FiShield className="text-xl text-sky-400" />

          <span className="text-sm">خرید امن و مطمئن</span>
        </div>

        <div className="flex items-center justify-center gap-3">
          <FiTruck className="text-xl text-sky-400" />

          <span className="text-sm">ارسال سریع سفارش‌ها</span>
        </div>

        <div className="flex items-center justify-center gap-3">
          <FiCreditCard className="text-xl text-sky-400" />

          <span className="text-sm">پرداخت آسان آنلاین</span>
        </div>
      </div>
    </>
  );
}

export default TrustUs;
