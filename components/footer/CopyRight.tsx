import { AiFillCopyrightCircle } from "react-icons/ai"

function CopyRight() {
  return (
    <>
    <div className="flex flex-col items-center justify-between gap-3 py-6 text-center text-xs text-gray-500 sm:flex-row sm:text-right">
          <p className="flex items-center gap-1">
            <AiFillCopyrightCircle size={14} />
            {new Date().getFullYear()}
            تمامی حقوق مادی و معنوی متعلق به فروشگاه یکتا می‌باشد.
          </p>

          <p className="text-gray-600">طراحی شده با ❤️ برای تجربه‌ای بهتر</p>
        </div>
    </>
  )
}

export default CopyRight