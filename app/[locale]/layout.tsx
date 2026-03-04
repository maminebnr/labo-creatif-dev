import Navbar from "@/components/Navbar";
import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import localFont from "next/font/local";
import "@fortawesome/fontawesome-free/css/all.min.css";

// Ginto Nord trial fonts (Light + Medium) loaded locally.
// Note: "Unlicensed Trial" fonts may prohibit production use—verify licensing before deployment.
export const gintoNord = localFont({
  src: [
    {
      path: "../fonts/ABCGintoNordLightTrial.otf",
      weight: "400", // Treat Light as 400 (adjust if you prefer 300)
      style: "normal",
    },
    {
      path: "../fonts/ABCGintoNordMediumTrial.otf",
      weight: "600", // Medium weight
      style: "normal",
    },
  ],
  variable: "--font-ginto-nord",
  display: "swap",
});
export default async function RootLayout({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  const messages = await getMessages();
  return (
    <html
      lang={locale}
      className={`${gintoNord.className} ${gintoNord.variable}`}
    >
      <body className="font-body">
        <NextIntlClientProvider messages={messages}>
          <div className="mx-auto w-full h-screen lg:px-20 px-5">
            <Navbar locale={locale} />
            {children}
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
