"use client"
import Image from "next/image";
import React from "react";
import { assets } from "../../assets/assets";
import { useLanguage } from "@/context/LanguageContext";

const Header = () => {
  const { t } = useLanguage();
  return (
    <div className="w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-2 lg:gap-4 ">
      <div className="mt-20 lg:mt-15">
        <Image src={assets.profile_img} alt="" className="w-32 rounded-full" />
      </div>

      <div className="flex items-center gap-2">
        <h3 className="text-xl md:text-2xl mb-3 ovo">{t('header', 'secondarytitle')}</h3>
        <Image src={assets.hand_icon} className="w-6 mb-3" alt="" />
      </div>
      <h1 className="text-4xl lg:text-5xl ovo">{t('header', 'title')}</h1>
      <p className={"max-w-2xl mx-auto ovo"}>
        {t('header', 'text')}
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-2 mt-none lg:mt-4">
        <a
          href={"#contact"}
          className="flex gap-2 items-center px-10 py-3 border border-white rounded-full bg-black text-white"
        >
          {t('header', 'button1')}
          <Image src={assets.right_arrow_white} alt="" className="size-5" />
        </a>
        <a
          rel="noopener noreferer"
          target="_blank"
          href={"/sample-resume.pdf"}
          download
          className="flex gap-2 px-10 py-3 border rounded-full border-gray-500 items-center"
        >
          {t('header', 'button2')}
          <Image src={assets.download_icon} alt="" className="size-5" />
        </a>
      </div>
    </div>
  );
};

export default Header;
