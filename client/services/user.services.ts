const login = async (email: string, password: string) => {
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            return {
                error: true,
                status: response.status,
                message: errorData.message || "Error desconocido",
            };
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al hacer login:", error);
        return {
            error: true,
            status: 500,
            message: "No se pudo conectar con el servidor",
        };
    }
};

const register = async (
    userName: string,
    email: string,
    password: string,
    passwordConfirmation: string,
    phone: string
) => {
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ userName, email, password, passwordConfirmation, phone }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            return {
                error: true,
                status: response.status,
                message: errorData.message || "Error desconocido",
            };
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al hacer register:", error);
        return {
            error: true,
            status: 500,
            message: "No se pudo conectar con el servidor",
        };
    }
};

const getUserDataFromToken = async (token: string) => {
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${token}`, {
            method: "GET",
            headers: {
                "Authorization": token,
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            const errorData = await response.json();
            return {
                error: true,
                status: response.status,
                message: errorData.message || "Error desconocido",
            };
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error al obtener los datos del usuario:", error);
        return {
            error: true,
            status: 500,
            message: "No se pudo conectar con el servidor",
        };
    }
};

export default { login, register, getUserDataFromToken};