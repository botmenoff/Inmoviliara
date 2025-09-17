'use client';
import { useState } from 'react';
import style from "./IniciarSessionModal.module.css";
import TextInput from "../TextInput/Input";
import PrimaryButton from '../PrimaryButton/PrimaryButton';
import UserService from '@/services/user.services';
import { useSpinner } from '@/context/SpinnerContext';
import { useTranslation } from 'react-i18next';
import {setToken} from '@/services/cookies.services'

interface Props {
    isVisible: boolean;
    onClose: () => void;
    onSwitchToRegister: () => void;
}

export default function IniciarSessionModal({ isVisible, onClose, onSwitchToRegister }: Props) {
    const { showSpinner, hideSpinner } = useSpinner();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [apiError, setApiError] = useState(false);
    const [apiErrorText, setApiErrorText] = useState("");
    const { t } = useTranslation();

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value);
    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value);

    const submit = async () => {
        setApiError(false);
        setApiErrorText("");
        showSpinner();
        try {
            const response = await UserService.login(email, password);
            if (response.error) {
                hideSpinner();
                setApiError(true);

                if (response.status === 401 || response.status === 400) {
                    setApiErrorText("Revisa el usuario o contraseña");
                } else {
                    setApiErrorText(response.message || "Error desconocido");
                }
            } else {
                hideSpinner();
                setToken(response.token)
                // localStorage.setItem("token", response.token);
                onClose();
                window.location.reload();
            }
        } catch (error) {
            hideSpinner();
            setApiError(true);
            setApiErrorText("Error inesperado, intenta de nuevo");
            console.log(error);
        }
    };

    return isVisible ? (
        <div className={style.background}>
            <div className={style.modal}>
                <h2>{t('components.modals.iniciarSession.title')}</h2>
                <TextInput value={email} onChange={handleEmailChange} type="email" placeholder={t('components.modals.common.emailPlaceholder')} />
                <TextInput value={password} onChange={handlePasswordChange} type="password" placeholder={t('components.modals.common.contrasenyaPassword')} />
                <p className={`${style.error} ${apiError ? style.visible : ''}`}>{apiErrorText}</p>
                <PrimaryButton text={t('components.modals.iniciarSession.title')} onClick={submit} disabled={!email || !password} />
                <p className={style.text}>
                {t('components.modals.common.aceptarTexto')} <span className={style.hilightText} onClick={onSwitchToRegister}>{t('components.modals.registro.title')}</span>
                </p>
                <div className={style.closeButtonContainer}>
                    <button className={style.closeButton} onClick={onClose}>✖</button>
                </div>
            </div>
        </div>
    ) : <></>;
}
