"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import style from "@/app/global.module.css";
import pisoServices from "@/services/piso.services";
import ShowPiso from "@/components/ShowPiso/ShowPiso";
import Piso from "@/interfaces/Interface-Piso";
import NoPisos from "@/components/NoPisos/NoPisos";
import { getToken } from "@/services/cookies.services";

export default function PisoFavotitos() {
    const [pisos, setPisos] = useState<Piso[]>([]); // Estado para almacenar los pisos
    const [error, setError] = useState<string | null>(null); // Estado para manejar errores

    useEffect(() => {
        const fetchPisos = async () => {
            try {
                // Verificar si hay un token en localStorage
                const token = getToken();

                // Realizar la solicitud con o sin el token
                const data = token
                    ? await pisoServices.getAllFavourites(token)
                    : null;

                // Verificar si la respuesta es un solo piso o una lista de pisos
                if (Array.isArray(data.message)) {
                    setPisos(data.message);
                } else if (data.message) {
                    setPisos([data.message]);
                } else {
                    setError("No se encontraron pisos.");
                }
            } catch (error) {
                console.error("Error al obtener los pisos:", error);
                setError("Ocurrió un error al obtener los pisos. Intenta nuevamente.");
            }
        };

        fetchPisos();
    }, []);

    return (
        <main className={style.main}>
            <Navbar />
            {error ? (
                <p className={style.error}>{error}</p>
            ) : (
                pisos.length > 0 ? (
                    pisos.map((piso, index) => (
                        <ShowPiso key={index} piso={piso} />
                    ))
                ) : (
                    <NoPisos/>
                )
            )}
        </main>
    );
}
