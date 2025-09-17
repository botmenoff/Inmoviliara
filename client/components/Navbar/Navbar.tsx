'use client'
import Image from 'next/image'
import Icon from "../../public/icons/Best House Sabadell Logo.png"
import UserIcon from "../../public/icons/usuario.png"
import PrimaryButton from "../PrimaryButton/PrimaryButton"
import styles from "@/components/Navbar/Navbar.module.css"
import IniciarSessionModal from '../IniciarSessionModal/IniciarSessionModal'
import RegisterModal from '../RegisterModal/RegisterModal'
import { useState, useEffect } from 'react';
import userServices from '@/services/user.services'
import HeartIcon from "@/public/icons/me-gusta (2).png"
import { useRouter } from 'next/navigation';
import UserData from '@/interfaces/UserData'
import { useSpinner } from '@/context/SpinnerContext';
import Selector from '../Selector/Selector'
import i18n from '@/config/i18next'
import BanderaCatalana from "@/public/icons/bandera.png"
import BanderaEspanya from "@/public/icons/mundo.png"
import { useTranslation } from 'react-i18next';
import { useTransition } from 'react';
import { useCallback } from 'react';
import {getToken, removeToken} from '@/services/cookies.services'

export default function Navbar() {
    const [isLoginModalVisible, setIsLoginModalVisible] = useState(false);
    const [isRegisterModalVisible, setIsRegisterModalVisible] = useState(false);
    const { showSpinner, hideSpinner } = useSpinner();
    const [userData, setUserData] = useState<UserData | null>(null);
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const { t } = useTranslation();
    const [isMounted, setIsMounted] = useState(false);

    const fetchUserData = useCallback(
        async (token: string) => {
            try {
                const response = await userServices.getUserDataFromToken(token);
                if (response.error) {
                    console.log("Error en la petición:", response.message);
                } else {
                    setUserData(response);
                }
            } catch (error) {
                router.push('/');
                console.error("Error inesperado en la petición:", error);
                removeToken();
            }
        },
        [router, setUserData] // agrega dependencias que uses dentro
    );

    useEffect(() => {
        setIsMounted(true);
        const token = getToken();
        if (token) {
            fetchUserData(token);
        }
    }, [fetchUserData]);

    async function handleLogout() {
        showSpinner();
        removeToken();
        setUserData(null);
        goToPage('/')
    }

    const handleCloseModal = () => {
        setIsLoginModalVisible(false);
        setIsRegisterModalVisible(false);
        const token = getToken();
        if (token) {
            fetchUserData(token);
        }
    };

    const handleSwitchToRegister = () => {
        setIsLoginModalVisible(false);
        setIsRegisterModalVisible(true);
    };

    const handleSwitchToLogin = () => {
        setIsRegisterModalVisible(false);
        setIsLoginModalVisible(true);
    };

    const goToPage = async (path: string) => {
        showSpinner();
        try {
            startTransition(() => {
                router.push(path);
            });
            // router.push(path);
        } finally {
            hideSpinner();
        }
    };

    useEffect(() => {
        if (!isPending) {
            hideSpinner();
        }
    }, [isPending, hideSpinner]);

    if (!isMounted) return null; // o un loader, skeleton, etc.

    return (
        <nav className={styles.navBar}>
            <a onClick={() => goToPage('/')} className={styles.pointer}>
                <Image className={styles.image} src={Icon} width={160} height={70} alt="Logo" />
            </a>
            <div className={styles.buttonContainer}>
                {userData ? (
                    <>
                        {/* <Image className={styles.profileImage} src={userData.profilePicture} width={65} height={65} alt="Logo" onClick={() => goToPage('/')} /> */}
                        {userData.isAdmin && (
                            <PrimaryButton text={t('components.navbar.crearPiso')} onClick={() => goToPage('/CreatePiso/CreatePiso')} />
                        )}
                        <PrimaryButton text={t('general.barcelones')} onClick={() => goToPage('/PisosFiltred/barcelones')} />
                        <PrimaryButton text={t('general.valles')} onClick={() => goToPage('/PisosFiltred/valles')} />
                        <PrimaryButton text={t('general.emporda')} onClick={() => goToPage('/PisosFiltred/emporda')} />
                        <PrimaryButton text={t('components.navbar.todos')} onClick={() => goToPage('/PisosFiltred/all')} />
                        <PrimaryButton text={t('components.navbar.favoritos')} iconSrc={HeartIcon} onClick={() => goToPage('/PisosFavoritos/PisosFavoritos')}></PrimaryButton>
                        <PrimaryButton text={t('components.navbar.cerrarSession')} onClick={handleLogout}></PrimaryButton>
                        <Selector
                            options={["Català", "Español"]}
                            onSelect={(value) => {
                                const selectedLang = value === 'Català' ? 'ca' : 'es';
                                i18n.changeLanguage(selectedLang);
                            }}
                            placeholder='Idioma'
                            icons={[BanderaCatalana, BanderaEspanya]}
                        />
                    </>
                ) : (
                    <>
                        <PrimaryButton text='Barcelones' onClick={() => goToPage('/PisosFiltred/barcelones')} />
                        <PrimaryButton text='Vallés' onClick={() => goToPage('/PisosFiltred/valles')} />
                        <PrimaryButton text='Emporda' onClick={() => goToPage('/PisosFiltred/emporda')} />
                        <PrimaryButton text={t('components.navbar.todos')} onClick={() => goToPage('/PisosFiltred/all')} />
                        <PrimaryButton text={t('components.navbar.iniciarSession')} iconSrc={UserIcon} onClick={() => setIsLoginModalVisible(true)} />
                        <Selector
                            options={["Català", "Español"]}
                            onSelect={(value) => {
                                const selectedLang = value === 'Català' ? 'ca' : 'es';
                                i18n.changeLanguage(selectedLang);
                            }}
                            placeholder='Idioma'
                            icons={[BanderaCatalana, BanderaEspanya]}
                        />
                    </>
                )}
            </div>
            {/* Modal de inicio de sesión */}
            <IniciarSessionModal isVisible={isLoginModalVisible} onClose={handleCloseModal} onSwitchToRegister={handleSwitchToRegister} />
            {/* Modal de registro */}
            <RegisterModal isVisible={isRegisterModalVisible} onClose={handleCloseModal} onSwitchToLogin={handleSwitchToLogin} />
        </nav>
    );
}
