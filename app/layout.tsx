import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import Container from "@/components/Container";
import ProviderStore from "@/components/cartComponents/Provider";
import Footer from "@/components/footer/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import Toastify from "@/components/Toastify";
import HeaderServer from "@/components/headerComponents/HeaderServer";

export const metadata: Metadata = {
  title: "فروشگاه یکتا",
  description: "تولید شده توسط شرکت یاوران نت",
};

const myFont = localFont({
  src: "../public/fonts/Vazir.woff2",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={myFont.className}>
      <body>
        <ProviderStore>
          <HeaderServer />
          <Container>{children}</Container>
          <Footer />
          <ScrollToTop />
          <Toastify />
        </ProviderStore>
      </body>
    </html>
  );
}
