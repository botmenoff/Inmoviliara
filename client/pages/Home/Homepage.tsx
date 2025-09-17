"use client";
import { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import style from "@/app/global.module.css";
import pageStyle from "./Homepage.module.css"
import Selector from "@/components/Selector/Selector";
import PrimaryButton from "@/components/PrimaryButton/PrimaryButton";
import { useRouter } from 'next/navigation';
import { useSpinner } from '@/context/SpinnerContext';
import { useTranslation } from 'react-i18next';
import Image from "next/image";
import Logo from "@/public/icons/Best House Sabadell Logo.png"

export default function Home() {
  const { showSpinner, hideSpinner } = useSpinner();
  const [selector, setSelectorOption] = useState("");
  const [isValid, setIsValid] = useState(true)
  const router = useRouter();
  const { t } = useTranslation();

  const handleGeneralDataChange = (value: string) => {
    let option = "";
    switch (value) {
      case "Vallès":
        option = "valles";
        break;
      case "Barcelonés":
        option = "barcelones";
        break;
      case "Empordà":
        option = "emporda";
        break;
      default:
        option = value.trim();
    }
    setSelectorOption(option);
    setIsValid(false);
  };

  const goToPage = async () => {
    showSpinner();
    try {
      console.log(selector);
      await router.push('/PisosFiltred/' + selector);
    } finally {
      hideSpinner();
    }
  };

  return (
    <main className={style.main}>
      <Navbar />
      <div className={pageStyle.upperSection}>
        <Image src={Logo} width={750} height={340} alt="logo" />
        <p className={pageStyle.text}>Text que hem passi el Ramon</p>
      </div>
      <div className={pageStyle.imageSection}>
        <div className={pageStyle.searchBox}>
          <h2 className={pageStyle.title}>{t('page.homepage.title')}</h2>
          <div className={pageStyle.controls}>
            <Selector
              options={['Vallès', 'Barcelonés', 'Empordà']}
              onSelect={handleGeneralDataChange}
            />
            <PrimaryButton
              text="Buscar"
              onClick={goToPage}
              disabled={isValid}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
