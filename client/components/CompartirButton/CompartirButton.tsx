"use client";
import { useState } from "react";
import ShareButton from "@/public/icons/participacion.png";
import Image from "next/image";
import styles from "./CompartirButton.module.css"; // Importamos estilos CSS
import { useTranslation } from 'react-i18next';

interface ComponentProps {
    width: number;
}

export default function CompartirButton({ width }: ComponentProps) {
    const [showToast, setShowToast] = useState(false);
    const { t } = useTranslation();

    const copyUrl = () => {
        if (typeof window !== "undefined") {
            const currentUrl = window.location.href;
            navigator.clipboard.writeText(currentUrl)
                .then(() => {
                    setShowToast(true);
                    setTimeout(() => setShowToast(false), 2000); // Oculta el toast después de 2 segundos
                })
                .catch(err => {
                    console.error("Error al copiar el enlace:", err);
                });
        }
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.tooltip}>{t('components.compartitButton.tooltip')}</div>
            <Image
                src={ShareButton}
                alt="Compartir"
                width={width}
                onClick={copyUrl}
                style={{ cursor: "pointer" }}
            />
            {showToast && <div className={styles.toast}>{t('components.compartitButton.toast')}</div>}
        </div>
    );
}
