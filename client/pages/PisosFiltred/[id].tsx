"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import style from "@/app/global.module.css";
import pisoServices from "@/services/piso.services";
import ShowPiso from "@/components/ShowPiso/ShowPiso";
import Piso from "@/interfaces/Interface-Piso";
import { useRouter } from 'next/router';
import NoPisos from "@/components/NoPisos/NoPisos";
import { getToken } from "@/services/cookies.services";

// 🔁 Función reutilizable para deduplicar pisos
const deduplicatePisos = (pisos: Piso[]): Piso[] => {
  return Array.from(new Map(pisos.map(p => [p._id, p])).values());
};

export default function PisosFiltred() {
  const router = useRouter();
  const { id } = router.query;

  const [pisos, setPisos] = useState<Piso[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchPisos = async (id: string) => {
    try {
      const token = getToken();
      let data
      if (id == 'all') {
        data = token
          ? await pisoServices.getAllPisoIdentified(token)
          : await pisoServices.getAllPiso();
      } else {
        data = token
          ? await pisoServices.getAllPisoIdentified(token, id)
          : await pisoServices.getAllPiso(id);
      }
      console.log(data);
      if (Array.isArray(data.message)) {
        setPisos(deduplicatePisos(data.message));
      } else if (data.message) {
        setPisos(deduplicatePisos([data.message]));
      } else {
        setError("No se encontraron pisos.");
      }
    } catch (error) {
      console.error("Error al obtener los pisos:", error);
      setError("Ocurrió un error al obtener los pisos. Intenta nuevamente.");
    }
  };

  useEffect(() => {
    if (typeof id === "string" && id.trim() !== "") {
      fetchPisos(id);
    }
  }, [id]);

  return (
    <main className={style.main}>
      <Navbar />
      {error ? (
        <p className={style.error}>{error}</p>
      ) : (
        pisos.length > 0 ? (
          pisos.map((piso) => (
            <ShowPiso key={piso._id} piso={piso} refreshPisos={() => fetchPisos(id as string)} />
          ))
        ) : (
          <NoPisos/>
        )
      )}
    </main>
  );
}
