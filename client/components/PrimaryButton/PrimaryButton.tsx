import Image, { StaticImageData } from 'next/image';
import styles from './PrimaryButton.module.css';

interface ButtonProps {
    text: string;
    iconSrc?: StaticImageData;
    iconPosition?: 'left' | 'right';
    onClick?: () => void;
    disabled?: boolean; // Nueva prop para deshabilitar el botón
}

export default function PrimaryButton({ text, iconSrc, iconPosition = 'left', onClick, disabled = false }: ButtonProps) {
    return (
        <button 
            className={`${styles.primaryButton} ${disabled ? styles.disabled : ''}`} 
            onClick={!disabled ? onClick : undefined} 
            disabled={disabled}
        >
            {/* Si el icono debe ir a la izquierda */}
            {iconSrc && iconPosition === 'left' && (
                <Image 
                    className={styles.image}
                    src={iconSrc} 
                    alt="icon" 
                    width={20} 
                    height={20} 
                />
            )}
            <p>{text}</p>
            {/* Si el icono debe ir a la derecha */}
            {iconSrc && iconPosition === 'right' && (
                <Image 
                    className={styles.image}
                    src={iconSrc} 
                    alt="icon" 
                    width={20} 
                    height={20} 
                />
            )}
        </button>
    );
}