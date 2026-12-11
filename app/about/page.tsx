import Link from "next/link";
import { FiShield, FiShoppingBag, FiHeadphones, FiHeart } from "react-icons/fi";

const listIcons = [
  {
    icon: FiShield,
    title: "خرید مطمئن",
    desc: "توجه به امنیت و اعتماد مشتریان",
  },
  {
    icon: FiShoppingBag,
    title: "انتخاب آسان",
    desc: "دسترسی ساده به محصولات",
  },
  {
    icon: FiHeadphones,
    title: "پشتیبانی مشتریان",
    desc: "پاسخگویی و همراهی با شما",
  },
  {
    icon: FiHeart,
    title: "رضایت مشتری",
    desc: "اولویت ما تجربه خوب شماست",
  },
];

function AboutUs() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12">
      <div className="grid items-center gap-8 rounded-3xl border border-sky-100 bg-linear-to-l from-sky-50 to-white p-6 sm:p-10 md:grid-cols-2">

        <article className="space-y-5">
          <span className="inline-block rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-600">
            درباره فروشگاه یکتا
          </span>

          <h2 className="text-2xl font-extrabold leading-relaxed text-slate-800 sm:text-3xl">
            تجربه‌ای ساده و مطمئن از
            <span className="text-sky-500"> خرید آنلاین</span>
          </h2>

          <p className="text-justify text-sm leading-8 text-slate-500 sm:text-base">
            فروشگاه یکتا با هدف فراهم کردن تجربه‌ای آسان و لذت‌بخش از خرید
            آنلاین فعالیت می‌کند. ما تلاش می‌کنیم با ارائه محصولات کاربردی،
            اطلاعات شفاف و خدمات مناسب، انتخاب و خرید را برای شما ساده‌تر کنیم.
          </p>

          <Link
            href="/store"
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:-translate-y-1 hover:bg-sky-600"
          >
            مشاهده محصولات
            <span>←</span>
          </Link>
        </article>

        {/* Features */}
        <div className="grid grid-cols-2 gap-4">
          {listIcons.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border border-sky-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg hover:shadow-sky-100"
              >
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-500">
                  <Icon size={23} />
                </div>

                <h3 className="mb-2 font-bold text-slate-700">{item.title}</h3>

                <p className="text-xs leading-6 text-slate-500">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
