import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

function ContactUs() {
  return (
    <>
      <div>
        <h3 className="mb-6 text-base font-bold text-white">ارتباط با ما</h3>

        <div className="space-y-5 text-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-sky-400">
              <FiPhone size={17} />
            </span>

            <div>
              <p className="mb-1 text-xs text-gray-500">شماره تماس</p>

              <p className="text-gray-300">۰۲۱-۱۲۳۴۵۶۷۸</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-sky-400">
              <FiMail size={17} />
            </span>

            <div>
              <p className="mb-1 text-xs text-gray-500">ایمیل پشتیبانی</p>

              <p className="text-gray-300">info@yektastore.ir</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-sky-400">
              <FiMapPin size={17} />
            </span>

            <div>
              <p className="mb-1 text-xs text-gray-500">آدرس</p>

              <p className="text-gray-300">تهران، ایران</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContactUs;
