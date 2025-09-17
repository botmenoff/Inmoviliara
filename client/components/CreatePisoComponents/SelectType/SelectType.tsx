import style from "./SelectType.module.css";
import TextInput from "@/components/TextInput/Input";
import { useState } from "react";
import { useTranslation } from 'react-i18next';

// Definir la interfaz para los datos
interface AddressData {
  houseNumber?: string;
  street: string;
  postalCode: string;
  city: string;
}

interface SelectTypeProps {
  setData: (data: AddressData) => void; // Función para pasar los datos al componente padre
}

export default function SelectType({ setData }: SelectTypeProps) {
  const [houseNumber, setHouseNumber] = useState("");
  const [street, setStreet] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [city, setCity] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const { t } = useTranslation();

  // Funciones de validación
  const validateHouseNumber = (value: string) => {
    if (!value.trim()) return "El número de la casa es obligatorio.";
    if (value.length < 1 || value.length > 10) return "Debe tener entre 1 y 10 caracteres.";
    return "";
  };

  const validateStreet = (value: string) => {
    if (!value.trim()) return "La calle es obligatoria.";
    return "";
  };

  const validatePostalCode = (value: string) => {
    if (!value.trim()) return "El código postal es obligatorio.";
    if (!/^\d{5}$/.test(value)) return "Debe ser un código postal válido (5 dígitos).";
    return "";
  };

  const validateCity = (value: string) => {
    if (!value.trim()) return "La ciudad es obligatoria.";
    return "";
  };

  // Función para manejar el cambio de los campos
  const handleChange = (
    setter: React.Dispatch<React.SetStateAction<string>>,
    validator: (value: string) => string,
    field: keyof AddressData
  ) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setter(value);
    setErrors(prev => ({ ...prev, [field]: validator(value) }));

    const updatedData: AddressData = {
      street,
      postalCode,
      city,
    };

    if (field === "houseNumber") {
      if (value !== "//") {
        updatedData.houseNumber = value;
      }
    } else {
      if (houseNumber !== "//") {
        updatedData.houseNumber = houseNumber;
      }
    }

    setData(updatedData);
  };

  return (
    <div className={style.container}>
      <div className={style.subsectionsContainer}>
        <h1>{t('components.selectType.title')}</h1>
        <TextInput
          value={street}
          onChange={handleChange(setStreet, validateStreet, "street")}
          type="text"
          placeholder={t('components.selectType.callePlaceholder')}
        />
        <p className={`${style.error} ${errors.street ? style.visible : ""}`}>{errors.street || ""}</p>

        <TextInput
          value={houseNumber}
          onChange={handleChange(setHouseNumber, validateHouseNumber, "houseNumber")}
          type="text"
          placeholder={t('components.selectType.nPorteriaPlaceholder')}
          info={true}
          infoText={t('components.selectType.infoText')}
        />
        <p className={`${style.error} ${errors.houseNumber ? style.visible : ""}`}>{errors.houseNumber || ""}</p>

        <TextInput
          value={postalCode}
          onChange={handleChange(setPostalCode, validatePostalCode, "postalCode")}
          type="text"
          placeholder={t('components.selectType.codipostalPlaceholder')}
        />
        <p className={`${style.error} ${errors.postalCode ? style.visible : ""}`}>{errors.postalCode || ""}</p>

        <TextInput
          value={city}
          onChange={handleChange(setCity, validateCity, "city")}
          type="text"
          placeholder={t('components.selectType.ciudadPlaceholder')}
        />
        <p className={`${style.error} ${errors.city ? style.visible : ""}`}>{errors.city || ""}</p>

        <p className={`${style.error} ${errors.state ? style.visible : ""}`}>{errors.state || ""}</p>

      </div>
    </div>
  );
}
