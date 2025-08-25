"use client"
import Image from 'next/image'
import React from 'react'
import { assets, socials } from '../../assets/assets'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'

const Footer = () => {
  const { language } = useLanguage();
  return (
    <div className='mt-20 w-full'>
      <div className='text-center'>
        <Image src={assets.logo} alt='' className='w-36 mx-auto mb-2' />
        <div className='flex items-center gap-2 w-max mx-auto ovo'>
          <a href="mailto:rodrirolon.rl@gmail.com?subject=Hello%20I'm%20contacting%20you%20from%20your%20portfolio" className='flex gap-2 text-gray-700'>
            rodrirolon.rl@gmail.com
            <Image src={assets.mail_icon} alt='' className='size-6' />
          </a>
        </div>
      </div>
      <div className='flex flex-col text-center lg:flex-row items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6'>
        <p className='ovo'>&copy; 2025 Rodrigo Rolón. {language != 'es' ? 'All rights reserved' : 'Todos los derechos reservados'}.</p>
        {/* social media links */}
        <ul className='flex flex-row gap-4 my-4 lg:my-0' >
          {socials.map((item, i) => {
            return (
              <li key={i}>
                <Link href={item.url} className='flex gap-2 lg:gap-1 cursor-pointer' target='_blank' rel="noopener noreferrer">
                  {item.icon}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default Footer