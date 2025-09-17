'use client';
import { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import userServices from "@/services/user.services";
import styles from "./ActionIcon.module.css";
import { useRouter } from 'next/navigation';
import { useSpinner } from '@/context/SpinnerContext';
import {getToken} from '@/services/cookies.services'

interface ActionIconProps {
    icon: StaticImageData;
    iconActive?: StaticImageData; // Icono alternativo cuando se cambia de estado
    alt: string;
    tooltip: string;
    width: number;
    pisoId: string;
    requireAdmin?: boolean;
    confirmMessage?: string;
    refreshPisos?: () => void;
    action: (pisoId: string, token: string) => Promise<void>;
    actionOnActive?: (pisoId: string, token: string) => Promise<void>; // Acción alternativa cuando el icono está activo
    checkIconStatus: (pisoId: string, token: string) => Promise<boolean>; // Función para verificar el estado del icono (si está activo o no)
    goToHome?: boolean
}

export default function ActionIcon({
    icon,
    iconActive,
    alt,
    tooltip,
    width,
    pisoId,
    requireAdmin = false,
    confirmMessage,
    refreshPisos,
    action,
    actionOnActive,
    checkIconStatus, // Añadimos la función para verificar el estado del icono
    goToHome
}: ActionIconProps) {
    const { showSpinner, hideSpinner } = useSpinner();
    const [token, setToken] = useState<string | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [isActive, setIsActive] = useState(false); // Estado para saber si el icono está activo o no
    const router = useRouter();

    useEffect(() => {
        const storedToken = getToken()
        if (storedToken) {
            setToken(storedToken);
            if (requireAdmin) {
                verifyAdmin(storedToken);
            }

            // Verificamos el estado del icono al cargar el componente
            checkIconStatus(pisoId, storedToken).then(status => {
                setIsActive(status); // Actualiza el estado del icono según la respuesta de la petición
            });
        }
    }, [pisoId, requireAdmin]);

    const verifyAdmin = async (token: string) => {
        try {
            const user = await userServices.getUserDataFromToken(token);
            setIsAdmin(user?.isAdmin || false);
        } catch (error) {
            console.error("Error verificando rol admin:", error);
        }
    };

    const handleClick = async () => {
        if (!token) {
            alert("Debes iniciar sesión para continuar.");
            return;
        }

        if (confirmMessage && !window.confirm(confirmMessage)) return;

        showSpinner();
        try {
            // Ejecuta la acción dependiendo de si el icono está activo o no
            if (isActive && actionOnActive) {
                await actionOnActive(pisoId, token); // Acción cuando el icono está activo
            } else {
                await action(pisoId, token); // Acción por defecto
            }

            // Después de realizar la acción, verificamos el estado del icono nuevamente
            const status = await checkIconStatus(pisoId, token);
            setIsActive(status); // Actualiza el estado del icono según la respuesta de la petición

            refreshPisos?.();
            hideSpinner();
        } catch (error) {
            console.error("Error ejecutando la acción:", error);
        } finally {
            if (goToHome) {
                router.push('/');
            }
            hideSpinner();
        }
    };

    if (requireAdmin && !isAdmin) return null;

    return (
        <div className={styles.wrapper}>
            <div className={styles.tooltip}>{tooltip}</div>
            <Image
                src={isActive && iconActive ? iconActive : icon} // Usa el icono activo si está disponible y el estado está activo
                alt={alt}
                onClick={handleClick}
                width={width}
                style={{ cursor: "pointer" }}
            />
        </div>
    );
}
