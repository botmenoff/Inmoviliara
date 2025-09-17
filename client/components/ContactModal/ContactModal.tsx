import { useState, useEffect } from "react";
import styles from "./ContactModal.module.css";
import { useTranslation } from 'react-i18next';

export default function ContactModal() {
    const { t, i18n } = useTranslation();
    const [message, setMessage] = useState(t('components.modals.contactModal.message'));

    // Actualiza el mensaje cuando cambia el idioma
    useEffect(() => {
        setMessage(t('components.modals.contactModal.message'));
    }, [i18n.language, t]);

    return (
        <div className={styles.modalWrapper}>
            <h3 className={styles.heading}>{t('components.modals.contactModal.title')}</h3>

            <textarea
                className={styles.textarea}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
            />

            <div className={styles.expandedFields}>
                <input type="email" placeholder={t('components.modals.contactModal.emailPlaceholder')} className={styles.input} />

                <div className={styles.phoneWrapper}>
                    <select className={styles.select}>
                        <option value="+34">+34</option>
                    </select>
                    <input
                        type="tel"
                        placeholder={t('components.modals.contactModal.telefonoPlaceholder')}
                        className={styles.phoneInput}
                    />
                </div>

                <input
                    type="text"
                    placeholder={t('components.modals.contactModal.nomPlaceholder')}
                    className={styles.input}
                />

                <label className={styles.privacy}>
                    <input type="checkbox" /> {t('components.modals.contactModal.aceptar')}{" "}
                    <a href="/politica-de-privacidad" target="_blank">
                        {t('components.modals.contactModal.politica')}
                    </a>
                </label>
            </div>

            <button className={styles.chatButton}> {t('components.modals.contactModal.button1')}</button>
            <a href="tel:" className={styles.phoneLink}>📞 {t('components.modals.contactModal.button2')}</a>
        </div>
    );
}
