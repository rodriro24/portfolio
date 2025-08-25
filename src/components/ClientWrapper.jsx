// ClientWrapper.jsx
'use client';
import { Theme } from "@radix-ui/themes";
import { LanguageProvider } from "@/context/LanguageContext";
import dynamic from "next/dynamic";

const NavBar = dynamic(() => import('@/components/NavBar'), { ssr: false });

export default function ClientWrapper({ children }) {
  return (
    <Theme>
      <LanguageProvider>
        <NavBar />
        {children}
      </LanguageProvider>
    </Theme>
  );
}
