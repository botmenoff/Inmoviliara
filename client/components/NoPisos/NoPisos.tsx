import Image from 'next/image';
import styles from './NoPisos.module.css';
import logo from "@/public/icons/Best House Sabadell Logo.png"
import { useTranslation } from 'react-i18next';

export default function NoPisos() {
    const { t } = useTranslation();
    return (
        <div className={styles.noPisosContainer}>
            <Image src={logo} width={550} height={250} alt="Logo" />
            <h2>{t('page.pisoDetail.noPisos')}</h2>
            <p>{t('page.pisoDetail.noPisosText')}</p>
        </div>
    );
}