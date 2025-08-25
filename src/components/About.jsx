"use client"
import Image from "next/image";
import React from "react";
import { assets, infoList, toolsData } from "../../assets/assets";
import { useLanguage } from "@/context/LanguageContext";

const About = () => {
  const { t, language } = useLanguage();
  return (
    <div id="aboutme" className="w-full px-[12%] py-10 lg:scroll-mt-4 scroll-mt-15">
      <h4 className={"text-center mb-2 text-lg ovo"}>
        {t('aboutme', 'secondarytitle')}
      </h4>
      <h2 className="text-center text-5xl ovo">
        {t('aboutme', 'title')}
      </h2>

      <div className="flex w-full flex-col lg:flex-row items-center gap-20 my-10">
        <div className="w-64 sm:w-80 rounded-3xl max-w-none">
          <Image src={assets.user_image} alt="user photo" className="rounded-3xl"/>
        </div>
        <div className="flex-1 space-y-5">
          <p className={'ovo'}>
            {t('aboutme', 'text')}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl ">
            {infoList.map((item, i) => {
              return (
                <li key={i} className="border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-[#fcf4ff] hover:-translate-y-1 transition-all duration-500 blackShadow">
                  <Image src={item.icon} alt={item.title[language]} className="w-7 mt-3"/>
                  <h3 className="my-4 font-semibold text-gray-700">
                    { item.title[language] }
                  </h3>
                  <p className="text-gray-600 text-sm">
                    { item.description[language] }
                  </p>
                </li>
              )
            })}
          </ul>

          <h4 className="my-6 font-semibold text-gray-700 text-center lg:text-start">
            {t('aboutme', 'tools')}
          </h4>
          <ul className="flex items-center gap-3 sm:gap-5">
            {
              toolsData.map((item, i) => {
                return (
                  <li key={i} className="aspect-square flex justify-center items-center w-12 sm:w-14 border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 transition-all duration-500">
                    <Image src={item} alt="" className="w-5 sm:w-7"/>
                  </li>
                )
              })
            }
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
