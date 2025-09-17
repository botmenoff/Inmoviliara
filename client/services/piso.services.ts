// import api from "@/config/axios.config";
// import { AxiosError } from "axios";
import PisoInterface from "@/interfaces/CreatePiso-Interface";

const createPiso = async (piso: PisoInterface, token: string) => {
    try {
        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/piso", {
            method: "POST",
            headers: {
                "Authorization": token,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(piso),
        });
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al crear el piso:", error);
        return { error: true, message: error };
    }
};

const uploadMedia = async (pisoId: string, file: File, token: string) => {
    try {
        const formData = new FormData();
        // Agregar archivo (campo 'file')
        formData.append("file", file);
        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/upload/" + pisoId, {
            method: "POST",
            headers: {
                "Authorization": token, // No agregamos "Content-Type", fetch lo maneja automáticamente
            },
            body: formData,
        });
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
        const data = await response.json();
        console.log("Piso creado con éxito:", data);
        return data;
    } catch (error) {
        console.error("Error al crear el piso:", error);
        return { error: true, message: error };
    }
};

const getPisoDetails = async (pisoId: string) => {
    try {
        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/piso/" + pisoId, {
            method: "GET",
            // headers: {
            //     "Authorization": token, // Agregar el token en la cabecera
            // },
        });

        // Verificar si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al obtener los detalles del piso:", error);
        return { error: true, message: error };
    }
};

const getAllPiso = async (groupLocation?: string) => {
    try {
        let url = process.env.NEXT_PUBLIC_API_URL + "/piso"
        if (groupLocation != undefined) {
            url = process.env.NEXT_PUBLIC_API_URL + "/piso?groupLocation=" + groupLocation
        }
        const response = await fetch(url, {
            method: "GET",
            // headers: {
            //     "Authorization": token, // Agregar el token en la cabecera
            // },
        });

        // Verificar si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al obtener los detalles del piso:", error);
        return { error: true, message: error };
    }
};

const getAllPisoIdentified = async (token: string, groupLocation?: string) => {
    try {
         let url = process.env.NEXT_PUBLIC_API_URL + "/piso"
        if (groupLocation != undefined) {
            url = process.env.NEXT_PUBLIC_API_URL + "/piso?groupLocation=" + groupLocation
        }
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Authorization": token, // Agregar el token en la cabecera
            },
        });

        // Verificar si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al obtener los detalles del piso:", error);
        return { error: true, message: error };
    }
};

const makePisoFavourite = async (pisoId: string, token: string) => {
    try {
        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/pisoFavourite/" + pisoId, {
            method: "GET",
            headers: {
                "Authorization": token, // Agregar el token en la cabecera
            },
        });

        // Verificar si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al obtener los detalles del piso:", error);
        return { error: true, message: error };
    }
};

const deletePisoFavourite = async (pisoId: string, token: string) => {
    try {
        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/pisoFavourite/" + pisoId, {
            method: "DELETE",
            headers: {
                "Authorization": token, // Agregar el token en la cabecera
            },
        });

        // Verificar si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al obtener los detalles del piso:", error);
        return { error: true, message: error };
    }
};

const deletePiso = async (pisoId: string, token: string) => {
    try {
        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/piso/" + pisoId, {
            method: "DELETE",
            headers: {
                "Authorization": token, // Agregar el token en la cabecera
            },
        });

        // Verificar si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al obtener los detalles del piso:", error);
        return { error: true, message: error };
    }
};

const getAllFavourites = async (token: string) => {
    try {
        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/pisoFavourite", {
            method: "GET",
            headers: {
                "Authorization": token, // Agregar el token en la cabecera
            },
        });

        // Verificar si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al obtener los detalles del piso:", error);
        return { error: true, message: error };
    }
};

const hiddePiso = async (pisoId: string, token: string) => {
    try {
        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/piso/hide/" + pisoId, {
            method: "GET",
            headers: {
                "Authorization": token, // Agregar el token en la cabecera
            },
        });

        // Verificar si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al obtener los detalles del piso:", error);
        return { error: true, message: error };
    }
};

const isPisoFavorite = async (pisoId: string, token: string) => {
    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/pisoFavourite/boolean/${pisoId}`, {
                method: "GET",
                headers: {
                    "Authorization": token, // Agregar el token en la cabecera
                },
            }
        );

        // Verificar si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data.isFavorite;  // Puede ser { isFavorite: true } o { isFavorite: false }
    } catch (error) {
        console.error("Error al verificar si el piso es favorito:", error);
        return { error: true, message: error };
    }
};

const isPisoVisible = async (pisoId: string, token: string) => {
    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/visible/${pisoId}`, {
                method: "GET",
                headers: {
                    "Authorization": token, // Agregar el token en la cabecera
                },
            }
        );

        // Verificar si la respuesta es exitosa
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data.isVisible;  // Puede ser { isVisible: true } o { isVisible: false }
    } catch (error) {
        console.error("Error al verificar si el piso es visible:", error);
        return { error: true, message: error };
    }
};

const modifyPisoPrice = async (token: string, pisoId: string, price: number, ) => {
    try {
        // El objeto que se va a enviar en el body debe contener el campo 'price'
        const piso = { price };

        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/piso/price/" + pisoId, {
            method: "PUT",
            headers: {
                "Authorization": token, // Se mantiene como estaba
                "Content-Type": "application/json",
            },
            body: JSON.stringify(piso), // Aquí es donde se coloca el objeto que contiene 'price'
        });

        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al modificar el precio del piso:", error);
        return { error: true, message: error };
    }
};

const modifyPisoNameDescription = async (token: string, pisoId: string, name: string, description: string ) => {
    try {
        // El objeto que se va a enviar en el body debe contener el campo 'price'
        const piso = { name,  description};

        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/piso/name/" + pisoId, {
            method: "PUT",
            headers: {
                "Authorization": token, // Se mantiene como estaba
                "Content-Type": "application/json",
            },
            body: JSON.stringify(piso), // Aquí es donde se coloca el objeto que contiene 'price'
        });

        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al modificar el precio del piso:", error);
        return { error: true, message: error };
    }
};


export default { createPiso, uploadMedia, getPisoDetails, getAllPiso, makePisoFavourite, deletePisoFavourite, getAllPisoIdentified, getAllFavourites, deletePiso, hiddePiso, isPisoFavorite, isPisoVisible, modifyPisoPrice, modifyPisoNameDescription};