"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { assets } from "../../assets/assets";
import { useLanguage } from "@/context/LanguageContext";
import LanguageSelector from "./DropdownMenu";
import "@theme-toggles/react/css/Classic.css";
import { Classic } from "@theme-toggles/react";

const NavBar = () => {
  const { t, language, setLanguage } = useLanguage();
  const [isToggled, setToggle] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false);
  const sideMenuRef = useRef();
  const closeMenu = () => {
    sideMenuRef.current.style.transform = "translateX(16rem)";
  };
  const openMenu = () => {
    sideMenuRef.current.style.transform = "translateX(-16rem)";
  };
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll); // cleanup
  }, []);

  return (
    <>
      <div className="fixed top-0 right-0 w-11/12 -z-10 -translate-y-[80%]">
        <Image
          src={assets.header_bg_color}
          className="w-full object-cover"
          alt=""
        />
      </div>
      <nav
        className={`w-full max-h-[80px]  fixed px-5 lg:px-8 xl:px-[8%] py-4  flex justify-between items-center z-50 ${
          isScrolled ? "bg-white/50 backdrop-blur-lg shadow-xs" : ""
        }`}
      >
        <Link href={"#home"}>
          <Image
            src={assets.logo}
            className="lg:w-30 w-20 cursor-pointer mr-14"
            alt="Logo"
          />
        </Link>

        <ul
          className={`hidden lg:flex gap-6 lg:gap-8 rounded-full px-12 py-3 ${
            isScrolled ? "" : "bg-white/50 shadow-sm"
          } transition-all duration-300`}
        >
          <li>
            <Link href={"#home"} className={"ovo"}></Link>
          </li>
          <li>
            <Link href={"#aboutme"} className={"ovo"}>
              {t("navbar", "aboutme")}
            </Link>
          </li>
          <li>
            <Link href={"#aboutme"} className={"ovo"}>
              {t("navbar", "tools")}
            </Link>
          </li>
          <li>
            <Link href={"#services"} className={"ovo"}>
              {t("navbar", "services")}
            </Link>
          </li>
          <li>
            <Link href={"#projects"} className={"ovo"}>
              {t("navbar", "projects")}
            </Link>
          </li>
          <li>
            <Link href={"#contact"} className={"ovo"}>
              {t("navbar", "contact")}
            </Link>
          </li>
        </ul>

        <div className="flex gap-x-4 items-center">
          <LanguageSelector
            language={language}
            setLanguage={setLanguage}
            isScrolled={isScrolled}
          />

          <div
            className={`text-2xl flex items-center cursor-pointer `}>
            <Classic duration={750} toggled={isToggled} toggle={setToggle} />
          </div>
          <Link
            href={"#contact"}
            className=" hidden lg:flex  items-center gap-3 px-10 py-2.5  border border-gray-500 rounded-full ml-4 hover:bg-[#fcf4ff] transition-all duration-500"
          >
            {" "}
            Contact{" "}
            <Image
              src={assets.arrow_icon}
              className="w-3"
              alt="arrow icon - go to contact box"
            />{" "}
          </Link>
          <button className="block lg:hidden ml-3" onClick={openMenu}>
            <Image
              src={assets.menu_black}
              alt=""
              className="w-6  cursor-pointer"
            />
          </button>
        </div>

        {/* menu movil */}
        <ul
          className={
            "flex flex-col lg:hidden gap-4 py-20 px-10 fixed top-0 bottom-0 w-64 z-50 h-screen bg-rose-50 transition duration-500 -right-64"
          }
          ref={sideMenuRef}
        >
          <div className="absolute top-6 right-6" onClick={closeMenu}>
            <Image
              src={assets.close_black}
              alt=""
              className="w-5 cursor-pointer"
            />
          </div>
          <li onClick={closeMenu}>
            <Link href={"#home"} className={"ovo"}>
              {" "}
              {t("navbar", "home")}
            </Link>
          </li>
          <li onClick={closeMenu}>
            <Link href={"#aboutme"} className={"ovo"}>
              {" "}
              {t("navbar", "aboutme")}
            </Link>
          </li>
          <li onClick={closeMenu}>
            <Link href={"#tools"} className={"ovo"}>
              {" "}
              {t("navbar", "tools")}
            </Link>
          </li>
          <li onClick={closeMenu}>
            <Link href={"#projects"} className={"ovo"}>
              {" "}
              {t("navbar", "projects")}
            </Link>
          </li>
          <li onClick={closeMenu}>
            <Link href={"#contact"} className={"ovo"}>
              {" "}
              {t("navbar", "contact")}
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default NavBar;
