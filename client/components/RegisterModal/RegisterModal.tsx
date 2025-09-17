'use client';
import { useState } from 'react';
import style from "@/components/IniciarSessionModal/IniciarSessionModal.module.css";
import TextInput from "../TextInput/Input";
import PrimaryButton from '../PrimaryButton/PrimaryButton';
import UserService from '@/services/user.services';
import { useSpinner } from '@/context/SpinnerContext';
import { useTranslation } from 'react-i18next';

interface Props {
    isVisible: boolean;
    onClose: () => void;
    onSwitchToLogin: () => void; // Función para cambiar a login
}

export default function RegisterModal({ isVisible, onClose, onSwitchToLogin }: Props) {
    const { showSpinner, hideSpinner } = useSpinner();
    const [userName, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [phone, setPhone] = useState('');
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [apiError, setApiError] = useState(false);
    const [apiErrorText, setApiErrorText] = useState("");
    const { t } = useTranslation();
    const [isDisabled, setIsDisabled] = useState(false); // Variable para gestionar el estado disabled

    // Funciones de validación
    const validateUserName = (value: string) => {
        if (!value.trim()) return "El nombre de usuario es obligatorio.";
        if (value.length < 3 || value.length > 30) return "Debe tener entre 3 y 30 caracteres.";
        if (!/^[a-zA-Z0-9]+$/.test(value)) return "Solo puede contener letras y números.";
        return "";
    };

    const validateEmail = (value: string) => {
        if (!value.trim()) return "El correo electrónico es obligatorio.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Formato de correo inválido.";
        return "";
    };

    const validatePassword = (value: string) => {
        if (!value.trim()) return "La contraseña es obligatoria.";
        if (value.length < 8) return "Debe tener al menos 8 caracteres.";
        if (!/[A-Z]/.test(value)) return "Debe contener al menos una mayúscula.";
        if (!/[0-9]/.test(value)) return "Debe contener al menos un número.";
        if (!/[!@#\$%\^&\*]/.test(value)) return "Debe contener al menos un caracter especial (!@#$%^&*).";
        return "";
    };

    const validatePasswordConfirmation = (value: string) => {
        if (!value.trim()) return "Debes confirmar la contraseña.";
        if (value !== password) return "Las contraseñas no coinciden.";
        return "";
    };

    const validatePhone = (value: string) => {
        if (!value.trim()) return "El número de teléfono es obligatorio.";
        if (!/^\+34\d{9}$/.test(value)) return "Debe seguir el formato: +34XXXXXXXXX.";
        return "";
    };

    // Manejo de cambios con validación
    const handleChange = (setter: React.Dispatch<React.SetStateAction<string>>, validator: (value: string) => string, field: string) =>
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const value = e.target.value;
            setter(value);
            setErrors(prev => ({ ...prev, [field]: validator(value) }));
    };

    const submit = async () => {
        setApiError(false);
        setApiErrorText("");
        showSpinner();

        // Validación final antes de enviar
        const newErrors = {
            userName: validateUserName(userName),
            email: validateEmail(email),
            password: validatePassword(password),
            passwordConfirmation: validatePasswordConfirmation(passwordConfirmation),
            phone: validatePhone(phone),
        };

        setErrors(newErrors);

        // Actualizamos el estado de isDisabled
        setIsDisabled(Object.values(newErrors).some(error => error));

        if (Object.values(newErrors).some(error => error)) {
            hideSpinner();
            return;
        }

        try {
            const response = await UserService.register(userName, email, password, passwordConfirmation, phone);
            if (response.error) {
                setApiError(true);
                setApiErrorText(response.message);
            } else {
                onClose();
            }
        } catch (error) {
            setApiError(true);
            setApiErrorText("Error inesperado, intenta de nuevo");
            console.error(error);
        } finally {
            hideSpinner();
        }
    };

    return isVisible ? (
        <div className={style.background}>
            <div className={style.modal}>
                <h2>{t('components.modals.registro.title')}</h2>

                <TextInput value={userName} onChange={handleChange(setUserName, validateUserName, "userName")} type="text" placeholder={t('components.modals.registro.usuarioPlaceholder')} />
                <p className={`${style.error} ${errors.userName ? style.visible : ""}`}>{errors.userName || ""}</p>

                <TextInput value={email} onChange={handleChange(setEmail, validateEmail, "email")} type="email" placeholder={t('components.modals.common.emailPlaceholder')} />
                <p className={`${style.error} ${errors.email ? style.visible : ""}`}>{errors.email || ""}</p>

                <TextInput value={phone} onChange={handleChange(setPhone, validatePhone, "phone")} type="phone" placeholder={t('components.modals.registro.telefonoPlaceholder')} />
                <p className={`${style.error} ${errors.phone ? style.visible : ""}`}>{errors.phone || ""}</p>

                <TextInput value={password} onChange={handleChange(setPassword, validatePassword, "password")} type="password" placeholder={t('components.modals.common.contrasenyaPassword')} />
                <p className={`${style.error} ${errors.password ? style.visible : ""}`}>{errors.password || ""}</p>

                <TextInput value={passwordConfirmation} onChange={handleChange(setPasswordConfirmation, validatePasswordConfirmation, "passwordConfirmation")} type="password" placeholder={t('components.modals.registro.contrasenyaConfirmation')} />
                <p className={`${style.error} ${errors.passwordConfirmation ? style.visible : ""}`}>{errors.passwordConfirmation || ""}</p>

                <p className={`${style.error} ${apiError ? style.visible : ""}`}>{apiErrorText || ""}</p>

                <PrimaryButton text={t('components.modals.registro.button')} onClick={submit} disabled={isDisabled} />

                <p className={style.text}>
                {t('components.modals.common.aceptarTexto')} <span className={style.hilightText} onClick={onSwitchToLogin}>{t('components.modals.iniciarSession.title')}</span>
                </p>
                <div className={style.closeButtonContainer}>
                    <button className={style.closeButton} onClick={onClose}>✖</button>
                </div>
            </div>
        </div>
    ) : null;
}
