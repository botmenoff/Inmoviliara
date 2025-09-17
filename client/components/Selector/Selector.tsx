import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import styles from "@/components/Selector/Selector.module.css";
import ArrowIcon from "@/public/icons/flecha-correcta.png";

interface SelectorProps {
    options: string[];
    onSelect: (value: string) => void;
    placeholder?: string;
    isDisabled?: boolean;
    icons?: StaticImageData[]; // Cambiado: array de iconos
    iconPosition?: "left" | "right";
}

export default function Selector({
    options,
    onSelect,
    placeholder = "Seleccionar",
    isDisabled = false,
    icons = [],
    iconPosition = "left",
}: SelectorProps) {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    const handleSelect = (index: number) => {
        setSelectedIndex(index);
        onSelect(options[index]);
        setIsOpen(false);
    };

    const toggleDropdown = () => {
        if (!isDisabled) {
            setIsOpen(!isOpen);
        }
    };

    return (
        <div className={`${styles.selector} ${isDisabled ? styles.disabled : ""}`}>
            <div
                className={`${styles.selectorBox} ${isDisabled ? styles.disabledBox : ""}`}
                onClick={toggleDropdown}
            >
                {/* Icono en la caja seleccionada */}
                {selectedIndex !== null && icons[selectedIndex] && iconPosition === "left" && (
                    <Image
                        src={icons[selectedIndex]}
                        width={20}
                        height={20}
                        alt="Icon"
                        className={styles.image}
                    />
                )}

                <span>{selectedIndex !== null ? options[selectedIndex] : placeholder}</span>

                {selectedIndex !== null && icons[selectedIndex] && iconPosition === "right" && (
                    <Image
                        src={icons[selectedIndex]}
                        width={20}
                        height={20}
                        alt="Icon"
                        className={styles.image}
                    />
                )}

                {/* Flecha de dropdown */}
                <Image
                    src={ArrowIcon}
                    width={20}
                    height={20}
                    alt="Dropdown Icon"
                    className={`${styles.arrow} ${isOpen ? styles.rotate : ""}`}
                />
            </div>

            {isOpen && !isDisabled && (
                <ul className={styles.options}>
                    {options.map((option, index) => (
                        <li key={index} onClick={() => handleSelect(index)} className={styles.optionItem}>
                            {icons[index] && iconPosition === "left" && (
                                <Image
                                    src={icons[index]}
                                    width={16}
                                    height={16}
                                    alt="Option Icon"
                                    className={styles.optionIcon}
                                />
                            )}
                            <span>{option}</span>
                            {icons[index] && iconPosition === "right" && (
                                <Image
                                    src={icons[index]}
                                    width={16}
                                    height={16}
                                    alt="Option Icon"
                                    className={styles.optionIcon}
                                />
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
