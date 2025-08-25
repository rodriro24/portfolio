"use client"
import React from 'react'
import { assets, serviceData } from '../../assets/assets'
import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'

const Services = () => {
  const { t, language } = useLanguage();
  return (
    <div id="services" className="w-full px-[12%] py-10 lg:scroll-mt-4 scroll-mt-15">
      <h4 className={"text-center mb-2 text-lg ovo"}> {t('services', 'secondarytitle')} </h4>
      <h2 className="text-center text-5xl ovo">{t('services', 'title')}</h2>
      <p className='text-center max-w-2xl mx-auto mt-5 mb-12 ovo' >
        {t('services', 'text')}
      </p>
      <div className='gridAuto gap-6 my-10'>
        {serviceData.map((item, i) => (
          <div key={i} className='border-gray-400 border-[0.5px] rounded-lg px-6 lg:px-10 py-10 blackShadow transition-all duration-500 hover:bg-[#fcf4ff] hover:-translate-y-1 pb-15'>
            <Image src={item.icon} alt={item.title[language]} className='w-10' />
            <h3 className='text-lg text-gray-700 my-4'>{item.title[language]}</h3>
            <p className='text-gray-700 text-sm'>{item.description[language]}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Services