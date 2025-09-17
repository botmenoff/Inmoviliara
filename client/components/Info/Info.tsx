import styles from './Info.module.css';
import Image from 'next/image';
import InfoIcon from '@/public/icons/boton-de-informacion.png'

interface Props {
    text: string;
    width: number;
    height: number;
}

export default function Info({ text, width, height }: Props) {
    return (
        <div className={styles.iconContainer} style={{ width, height }}>
            <div className={styles.icon}>
                <Image
                    src={InfoIcon}
                    width={width}
                    height={height}
                    alt='Un boton de informacion'
                />
            </div>
            <div className={styles.tooltip}>{text}</div>
        </div>
    );
}
