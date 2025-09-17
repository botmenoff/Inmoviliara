import { useEffect, useState } from "react";
import HeartIcon from "@/public/icons/me-gusta (1).png";
import HeartIconActive from "@/public/icons/me-gusta (2).png";
import Image from "next/image";
import styles from "./Heart.module.css";
import pisoServices from "@/services/piso.services";
import { useSpinner } from '@/context/SpinnerContext';
import {getToken} from '@/services/cookies.services'

interface HeartProps {
    width: number;
    pisoId: string;
    setDefaultActive?: boolean;
    refreshPisos?: () => void; // Propiedad para la función de actualización
}

export default function Heart({ width, pisoId, setDefaultActive, refreshPisos }: HeartProps) {
    const [isActive, setIsActive] = useState(setDefaultActive || false);
    const { showSpinner, hideSpinner } = useSpinner();
    const [token, setToken] = useState<string | undefined>(undefined);

    useEffect(() => {
        const storedToken = getToken();
        setToken(storedToken);
    }, []);

    const setActive = async () => {
        if (!token) {
            alert("Debes iniciar sesión para marcar como favorito.");
            return;
        }

        showSpinner();
        try {
            if (isActive) {
                await pisoServices.deletePisoFavourite(pisoId, token);
                setIsActive(false);
            } else {
                await pisoServices.makePisoFavourite(pisoId, token);
                setIsActive(true);
            }
            // Llamamos a la función para actualizar los pisos
            if (refreshPisos == undefined) {

            } else {
                refreshPisos();
            }
        } catch (err) {
            console.error("Error al actualizar favorito:", err);
        } finally {
            hideSpinner();
        }
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.tooltip}>Marcar como favorito</div>
            <Image
                src={!isActive ? HeartIconActive : HeartIcon}
                alt="Marcar favorito"
                onClick={setActive}
                width={width}
                style={{ cursor: "pointer" }}
            />
        </div>
    );
}
