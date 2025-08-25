"use client";
import Image from "next/image";
import React, { useState } from "react";
import { assets } from "../../assets/assets";
import { Loader } from "rsuite";
import "rsuite/Loader/styles/index.css";
import toast, { Toaster } from "react-hot-toast";
import { useLanguage } from "@/context/LanguageContext";

const Contact = () => {
  const { t } = useLanguage();
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSending(true);
    const formData = new FormData(event.target);

    formData.append("access_key", "cb02da26-349c-49e1-8c84-7009fb78a2c4");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      toast.success("Form Submitted Successfully", {
        duration: 3000,
        style: {
          border: "1px solid #00B4D8",
          padding: "8px",
          color: "#000",
        },
        iconTheme: {
          primary: "#00B4D8",
          secondary: "#FFFAEE",
        },
      });
      event.target.reset();
    } else {
      console.log("Error", data);
    }
    setIsSending(false);
  };

  return (
    <div
      style={{ backgroundImage: `url("/footer-bg-color.png")` }}
      id="contact"
      className="w-full px-[4%] lg:px-[12%] py-10 scroll-mt-20 bg-no-repeat bg-center bg-[length:90%_auto] shadow-3xl"
    >
      <Toaster position="bottom-right" reverseOrder={false} />
      <h4 className={"text-center mb-2 text-lg ovo ovo"}>
        {" "}
        {t('contact', 'secondarytitle')}
      </h4>
      <h2 className="text-center text-5xl ovo">{t('contact', 'title')}</h2>
      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 ovo">
        {t('contact', 'text')}
      </p>

      <form className="max-w-2xl mx-auto px-[3%]" onSubmit={handleSubmit}>
        <div className=" flex flex-col lg:flex-row gap-4 mt-10 mb-8">
          <input
            disabled={isSending}
            type="text"
            name="name"
            placeholder={t('contact', 'input1')}
            required
            className="flex-1 p-3 outline-none border-[.5px] border-gray-400 rounded-md bg-white"
          />
          <input
            disabled={isSending}
            type="email"
            name="email"
            placeholder={t('contact', 'input2')}
            required
            className="flex-1 p-3 outline-none border-[.5px] border-gray-400 rounded-md bg-white"
          />
        </div>
        <textarea
          disabled={isSending}
          rows="6"
          name="message"
          placeholder={t('contact', 'input3')}
          required
          className="mb-6 w-full p-4 outline-none border-[.5px] border-gray-400 rounded-md bg-white min-h-[60px]"
        />

        <button className="px-10 py-3 w-max flex items-center justify-center gap-2 bg-black/80 rounded-full mx-auto hover:bg-black duration-500 transition-all ovo-white cursor-pointer">
          {!isSending ? (
            <>
              {t('contact', 'button')}
              <Image
                src={assets.right_arrow_white}
                alt="send message"
                className="w-4"
              />
            </>
          ) : (
            <>
              {t('contact', 'button2')} <Loader size="sm" />
            </>
          )}
        </button>
        <p></p>
      </form>
    </div>
  );
};

export default Contact;
