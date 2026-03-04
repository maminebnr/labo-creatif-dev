"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { ChangeEvent, useState } from "react";
import SwitchLan from "./switchBtn";
import logo from "../app/Assets/labo.png";
import Image from "next/image";
import { RequestBtn } from "./requestbtn";
import { Btn } from "./btn";
import "./navbar.css";

const Navbar = ({ locale }: { locale: string }) => {
  const t = useTranslations("NavbarLinks");
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLanguageChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const newLocale = e.target.value as string;
    const path = pathname.split("/").slice(2).join("/");
    router.push(`/${newLocale}/${path}`);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="w-full flex border-b border-black items-center justify-between   relative">
      <div className="flex items-center">
        <Link href={`/${locale}/`}>
          <Image
            src={logo}
            alt="Logo"
            className="w-[100px] h-[60px] sm:w-[100px] sm:h-[60px] md:w-[120px] md:h-[70px] lg:w-[120px] lg:h-[70px] xl:w-[180px] xl:h-[100px]"
          />
        </Link>
      </div>

      {/* Desktop Menu */}
      <div className="desktop-menu hidden items-center gap-1 xl:gap-2">
        <SwitchLan
          value={locale}
          onChange={(e) => {
            const newLocale = e.target.checked ? "en" : "fr";
            const path = pathname.split("/").slice(2).join("/");
            router.push(`/${newLocale}/${path}`);
          }}
        />
        <RequestBtn />
        <Btn text="phone" text1="(+216) 98 616 797" text2="(+216) 98 616 784" />
        <Btn
          text="email"
          text1="sheimakhaznadar@labo-creatif.com"
          text2="medinekharrat@labo-creatif.com"
        />
      </div>

      {/* Mobile Menu Toggle */}
      <button
        className="mobile-toggle flex flex-col justify-center items-center w-8 h-8 space-y-1"
        onClick={toggleMobileMenu}
        aria-label="Toggle mobile menu"
      >
        <span
          className={`block w-6 h-0.5 bg-black transition-transform duration-300 ${
            isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
          }`}
        ></span>
        <span
          className={`block w-6 h-0.5 bg-black transition-opacity duration-300 ${
            isMobileMenuOpen ? "opacity-0" : ""
          }`}
        ></span>
        <span
          className={`block w-6 h-0.5 bg-black transition-transform duration-300 ${
            isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
          }`}
        ></span>
      </button>

      {/* Mobile Menu */}
      <div
        className={`mobile-menu absolute top-full left-0 w-full bg-white border-b border-black shadow-lg transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="flex flex-col items-center gap-4 py-4 px-4">
          <SwitchLan
            value={locale}
            onChange={(e) => {
              const newLocale = e.target.checked ? "en" : "fr";
              const path = pathname.split("/").slice(2).join("/");
              router.push(`/${newLocale}/${path}`);
              setIsMobileMenuOpen(false);
            }}
          />
          <div className="w-full">
            <RequestBtn />
          </div>
          <div className="w-full flex flex-col gap-2">
            <Btn
              text="phone"
              text1="(+216) 98 616 797"
              text2="(+216) 98 616 784"
            />
            <Btn
              text="email"
              text1="sheimakhaznadar@labo-creatif.com"
              text2="medinekharrat@labo-creatif.com"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
