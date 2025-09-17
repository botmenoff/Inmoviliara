'use client';
import { useEffect, useState } from "react";
import style from "./ChangeModalPrice.module.css";
import { useSpinner } from '@/context/SpinnerContext';
import pisoServices from "@/services/piso.services";
import userServices from "@/services/user.services";
import { useTranslation } from 'react-i18next';
import {getToken} from '@/services/cookies.services'

interface Props {
    isVisible: boolean;
    onClose: () => void;
    pisoId: string;
    mode: 'price' | 'nameDescription';
    refreshPisos?: () => void;
    requireAdmin?: boolean;
}

export default function ShowPiso({ isVisible, onClose, pisoId, mode, refreshPisos, requireAdmin }: Props) {
    const { showSpinner, hideSpinner } = useSpinner();
    const [price, setPrice] = useState('');
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [isAdmin, setIsAdmin] = useState(false);
    const token = getToken();
    const { t } = useTranslation();

    useEffect(() => {
        if (token && requireAdmin) {
            verifyAdmin(token);
        }
    }, [token, requireAdmin]);

    const verifyAdmin = async (token: string) => {
        try {
            const user = await userServices.getUserDataFromToken(token);
            setIsAdmin(user?.isAdmin || false);
        } catch (error) {
            console.error("Error verificando rol admin:", error);
            setIsAdmin(false);
        }
    };

    const handleSubmit = async () => {
        showSpinner();
        try {
            if (mode === 'price') {
                if (!price) return;
                const numericPrice = parseFloat(price);
                if (isNaN(numericPrice) || numericPrice <= 0) {
                    alert(t('components.modals.modificarPrecio.errorValid'));
                    return;
                }

                if (token) {
                    await pisoServices.modifyPisoPrice(token, pisoId, numericPrice);
                } else {
                    alert(t('components.modals.modificarPrecio.errorToken'));
                }
            } else if (mode === 'nameDescription') {
                if (!name && !description) {
                    alert(t('components.modals.modificarNombreDescripcion.errorEmpty'));
                    return;
                }

                if (token) {
                    await pisoServices.modifyPisoNameDescription(token, pisoId, name, description);
                } else {
                    alert(t('components.modals.modificarNombreDescripcion.errorToken'));
                }
            }

            refreshPisos?.();
            setPrice('');
            setName('');
            setDescription('');
            onClose();
        } catch (error) {
            console.error(error);
        } finally {
            hideSpinner();
        }
    };

    if (!isVisible) return null;
    if (requireAdmin && !isAdmin) return null;

    return (
        <div className={style.background}>
            <div className={style.modal}>
                <h2>
                    {mode === 'price'
                        ? t('components.modals.modificarPrecio.title')
                        : t('components.modals.modifyNameDescription.title')}
                </h2>

                {mode === 'price' ? (
                    <input
                        type="number"
                        placeholder={t('components.modals.modificarPrecio.inputPlaceholder')}
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className={style.input}
                    />
                ) : (
                    <>
                        <input
                            type="text"
                            placeholder={t('components.modals.modifyNameDescription.inputName')}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className={style.input}
                        />
                        <textarea
                            className={style.input}
                            placeholder={t('components.modals.modifyNameDescription.inputDescription')}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </>
                )}

                <button
                    className={style.button}
                    onClick={handleSubmit}
                    disabled={
                        (mode === 'price' && !price) ||
                        (mode === 'nameDescription' && !name && !description)
                    }
                >
                    {t('components.modals.common.confirm')}
                </button>
                <div className={style.closeButtonContainer}>
                    <button className={style.closeButton} onClick={onClose}>✖</button>
                </div>
            </div>
        </div>
    );
}
