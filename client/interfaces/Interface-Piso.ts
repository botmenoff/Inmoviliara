export default interface Piso {
    _id: string;
    name: string;
    description: string;
    price: number;
    squareMeters: number;
    sqareMetersParcel?: number;
    numberOfRooms: number;
    numberOfBathrooms: number;
    pisoType: string;
    pisoMonatary: string;
    groupLocation: string;
    userRef: string;
    hidden: boolean;
    location: { 
        state: string,
        city: string,
        county: string,
        locationAproximation: [number, number][] 
    } | null;
    services: {
        wifi: boolean;
        tv: boolean;
        cocina: boolean;
        galeria: boolean;
        garaje: boolean;
        piscina: boolean;
        aireAcondicionado: boolean;
        calefaccion: boolean;
        terraza: boolean;
        balcon: boolean;
        jardin: boolean;
        terreno: boolean
    };
    isFavourite?: boolean,
    pisoMedias: { url: string; mediaType: "photo" | "video" }[];
}
