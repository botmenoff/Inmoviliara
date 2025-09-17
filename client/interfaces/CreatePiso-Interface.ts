export default interface PropertyRequest {
    // General params
    name: string;
    description: string;
    price: number;
    squareMeters: number;
    sqareMetersParcel?: number;
    numberOfRooms: number;
    numberOfBathrooms: number;
    pisoType: "casa" | "piso" | "";
    pisoMonatary: "comprar" | "alquilar" | "";
    groupLocation: 'valles'| 'barcelones' | 'emporda' | '';

    // Location
    houseNumber?: string;
    street: string;
    postalCode: string;
    city: string;
    state: string;
    country: string;

    // Services
    cocina?: boolean;
    galeria?: boolean;
    aireAcondicionado?: boolean;
    wifi?: boolean;
    tv?: boolean;
    garaje?: boolean;
    piscina?: boolean;
    calefaccion?: boolean;
    terraza?: boolean;
    balcon?: boolean;
    jardin?: boolean;
    terreno?: boolean
}