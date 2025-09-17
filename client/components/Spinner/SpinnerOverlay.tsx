import styles from "./SpinnerOverlay.module.css";

export default function SpinnerOverlay() {
    return (
        <div className={styles.overlay}>
            <div className={styles.spinner}></div>
        </div>
    );
}
